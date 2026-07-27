import type { Config, Context } from '@netlify/functions'
import { desc, eq, and } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { articles, bookmarks, categories } from '../../db/schema.js'
import { errorResponse, requireUser } from './lib/auth.js'

export default async (request: Request, context: Context) => {
  try {
    const user = await requireUser()
    const articleId = Number(context.params.articleId)

    if (request.method === 'GET') {
      const rows = await db
        .select({
          id: articles.id,
          title: articles.title,
          slug: articles.slug,
          excerpt: articles.excerpt,
          imageUrl: articles.imageUrl,
          authorName: articles.authorName,
          publishedAt: articles.publishedAt,
          categoryName: categories.name,
          categorySlug: categories.slug,
          categoryColor: categories.color,
          bookmarkedAt: bookmarks.createdAt,
        })
        .from(bookmarks)
        .innerJoin(articles, eq(bookmarks.articleId, articles.id))
        .innerJoin(categories, eq(articles.categoryId, categories.id))
        .where(eq(bookmarks.userId, user.id))
        .orderBy(desc(bookmarks.createdAt))
      return Response.json(rows)
    }

    if (request.method === 'POST') {
      const body = await request.json().catch(() => ({}))
      const id = articleId || Number(body.articleId)
      if (!id) return Response.json({ message: 'ID berita tidak valid.' }, { status: 422 })
      await db.insert(bookmarks).values({ userId: user.id, articleId: id }).onConflictDoNothing()
      return Response.json({ message: 'Berita disimpan.' }, { status: 201 })
    }

    if (request.method === 'DELETE' && articleId) {
      await db.delete(bookmarks).where(and(eq(bookmarks.userId, user.id), eq(bookmarks.articleId, articleId)))
      return Response.json({ message: 'Berita dihapus dari simpanan.' })
    }

    return new Response(null, { status: 405 })
  } catch (error) {
    return errorResponse(error)
  }
}

export const config: Config = {
  path: ['/api/bookmarks', '/api/bookmarks/:articleId'],
}
