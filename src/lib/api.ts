import type { Article, ArticleInput, Category } from '../types'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Permintaan gagal diproses.')
  return data as T
}

export const api = {
  articles(params = '') {
    return request<Article[]>(`/api/articles${params}`)
  },
  article(slug: string, admin = false) {
    return request<Article>(`/api/articles/${slug}${admin ? '?view=admin' : ''}`)
  },
  categories() {
    return request<Category[]>('/api/categories')
  },
  createArticle(input: ArticleInput) {
    return request<Article>('/api/articles', { method: 'POST', body: JSON.stringify(input) })
  },
  updateArticle(slug: string, input: ArticleInput) {
    return request<Article>(`/api/articles/${slug}`, { method: 'PUT', body: JSON.stringify(input) })
  },
  deleteArticle(slug: string) {
    return request<{ message: string }>(`/api/articles/${slug}`, { method: 'DELETE' })
  },
  bookmarks() {
    return request<Article[]>('/api/bookmarks')
  },
  addBookmark(articleId: number) {
    return request<{ message: string }>('/api/bookmarks', { method: 'POST', body: JSON.stringify({ articleId }) })
  },
  removeBookmark(articleId: number) {
    return request<{ message: string }>(`/api/bookmarks/${articleId}`, { method: 'DELETE' })
  },
  adminStats() {
    return request<{ articles: number; published: number; drafts: number; bookmarks: number }>('/api/admin/stats')
  },
}
