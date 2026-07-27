import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../lib/format'
import type { Article } from '../types'

export function ArticleCard({ article, compact = false }: { article: Article; compact?: boolean }) {
  return (
    <article className={`article-card ${compact ? 'compact' : ''}`}>
      <Link to={`/berita/${article.slug}`} className="card-image-wrap">
        <img src={article.imageUrl} alt="" className="card-image" />
        <span className="card-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="card-copy">
        <span className="category-label" style={{ color: article.categoryColor }}>{article.categoryName}</span>
        <h3><Link to={`/berita/${article.slug}`}>{article.title}</Link></h3>
        {!compact && <p>{article.excerpt}</p>}
        <div className="article-meta"><span>{article.authorName}</span><span>{formatDate(article.publishedAt)}</span></div>
      </div>
    </article>
  )
}
