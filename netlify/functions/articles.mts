import type { Config, Context } from '@netlify/functions'
import { and, desc, eq, ilike, or } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { articles, categories } from '../../db/schema.js'
import { errorResponse, requireAdmin } from './lib/auth.js'

const articleFields = {
  id: articles.id,
  title: articles.title,
  slug: articles.slug,
  excerpt: articles.excerpt,
  content: articles.content,
  imageUrl: articles.imageUrl,
  categoryId: articles.categoryId,
  categoryName: categories.name,
  categorySlug: categories.slug,
  categoryColor: categories.color,
  authorName: articles.authorName,
  status: articles.status,
  isFeatured: articles.isFeatured,
  publishedAt: articles.publishedAt,
  createdAt: articles.createdAt,
  updatedAt: articles.updatedAt,
}

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default async (request: Request, context: Context) => {
  try {
    const url = new URL(request.url)
    const slug = context.params.slug

    if (request.method === 'GET') {
      const adminView = url.searchParams.get('view') === 'admin'
      if (adminView) await requireAdmin()

      if (slug) {
        const [article] = await db
          .select(articleFields)
          .from(articles)
          .innerJoin(categories, eq(articles.categoryId, categories.id))
          .where(adminView ? eq(articles.slug, slug) : and(eq(articles.slug, slug), eq(articles.status, 'published')))
          .limit(1)

        return article
          ? Response.json(article)
          : Response.json({ message: 'Berita tidak ditemukan.' }, { status: 404 })
      }

      const category = url.searchParams.get('category')
      const search = url.searchParams.get('search')
      const conditions = adminView ? [] : [eq(articles.status, 'published')]
      if (category) conditions.push(eq(categories.slug, category))
      if (search) {
        conditions.push(or(ilike(articles.title, `%${search}%`), ilike(articles.excerpt, `%${search}%`))!)
      }

      const rows = await db
        .select(articleFields)
        .from(articles)
        .innerJoin(categories, eq(articles.categoryId, categories.id))
        .where(conditions.length ? and(...conditions) : undefined)
        .orderBy(desc(articles.publishedAt), desc(articles.createdAt))

      return Response.json(rows)
    }

    if (request.method === 'POST') {
      const user = await requireAdmin()
      const body = await request.json()
      const title = String(body.title ?? '').trim()
      if (!title || !body.excerpt || !body.content || !body.categoryId) {
        return Response.json({ message: 'Judul, ringkasan, isi, dan kategori wajib diisi.' }, { status: 422 })
      }

      const [created] = await db
        .insert(articles)
        .values({
          title,
          slug: makeSlug(body.slug || title),
          excerpt: String(body.excerpt),
          content: String(body.content),
          imageUrl: String(body.imageUrl || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1600&q=85'),
          categoryId: Number(body.categoryId),
          authorName: String(body.authorName || user.name || user.email || 'Redaksi Lensa'),
          status: body.status === 'published' ? 'published' : 'draft',
          isFeatured: Boolean(body.isFeatured),
          publishedAt: body.status === 'published' ? new Date() : null,
        })
        .returning()

      return Response.json(created, { status: 201 })
    }

    if (request.method === 'PUT' && slug) {
      await requireAdmin()
      const body = await request.json()
      const title = String(body.title ?? '').trim()
      const [updated] = await db
        .update(articles)
        .set({
          title,
          slug: makeSlug(body.slug || title),
          excerpt: String(body.excerpt),
          content: String(body.content),
          imageUrl: String(body.imageUrl),
          categoryId: Number(body.categoryId),
          authorName: String(body.authorName || 'Redaksi Lensa'),
          status: body.status === 'published' ? 'published' : 'draft',
          isFeatured: Boolean(body.isFeatured),
          publishedAt: body.status === 'published' ? new Date(body.publishedAt || Date.now()) : null,
          updatedAt: new Date(),
        })
        .where(eq(articles.slug, slug))
        .returning()

      return updated
        ? Response.json(updated)
        : Response.json({ message: 'Berita tidak ditemukan.' }, { status: 404 })
    }

    if (request.method === 'DELETE' && slug) {
      await requireAdmin()
      const [deleted] = await db.delete(articles).where(eq(articles.slug, slug)).returning({ id: articles.id })
      return deleted
        ? Response.json({ message: 'Berita berhasil dihapus.' })
        : Response.json({ message: 'Berita tidak ditemukan.' }, { status: 404 })
    }

    return new Response(null, { status: 405 })
  } catch (error) {
    return errorResponse(error)
  }
}

export const config: Config = {
  path: ['/api/articles', '/api/articles/:slug'],
}
