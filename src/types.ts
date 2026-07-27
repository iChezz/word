import type { User } from '@netlify/identity'

export type { User }

export interface Category {
  id: number
  name: string
  slug: string
  color: string
}

export interface Article {
  id: number
  title: string
  slug: string
  excerpt: string
  content?: string
  imageUrl: string
  categoryId?: number
  categoryName: string
  categorySlug: string
  categoryColor: string
  authorName: string
  status?: 'draft' | 'published'
  isFeatured?: boolean
  publishedAt: string | null
  createdAt?: string
  updatedAt?: string
  bookmarkedAt?: string
}

export interface ArticleInput {
  title: string
  slug?: string
  excerpt: string
  content: string
  imageUrl: string
  categoryId: number
  authorName: string
  status: 'draft' | 'published'
  isFeatured: boolean
  publishedAt?: string | null
}
