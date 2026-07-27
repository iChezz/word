import type { Config } from '@netlify/functions'
import { asc } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { categories } from '../../db/schema.js'
import { errorResponse } from './lib/auth.js'

export default async () => {
  try {
    return Response.json(await db.select().from(categories).orderBy(asc(categories.name)))
  } catch (error) {
    return errorResponse(error)
  }
}

export const config: Config = { path: '/api/categories', method: 'GET' }
