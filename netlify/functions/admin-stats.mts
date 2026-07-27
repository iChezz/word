import type { Config } from '@netlify/functions'
import { count, eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { articles, bookmarks } from '../../db/schema.js'
import { errorResponse, requireAdmin } from './lib/auth.js'

export default async () => {
  try {
    await requireAdmin()
    const [[articleCount], [publishedCount], [draftCount], [bookmarkCount]] = await Promise.all([
      db.select({ value: count() }).from(articles),
      db.select({ value: count() }).from(articles).where(eq(articles.status, 'published')),
      db.select({ value: count() }).from(articles).where(eq(articles.status, 'draft')),
      db.select({ value: count() }).from(bookmarks),
    ])
    return Response.json({
      articles: articleCount.value,
      published: publishedCount.value,
      drafts: draftCount.value,
      bookmarks: bookmarkCount.value,
    })
  } catch (error) {
    return errorResponse(error)
  }
}

export const config: Config = { path: '/api/admin/stats', method: 'GET' }
