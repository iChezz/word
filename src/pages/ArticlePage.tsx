import { Bookmark, Check, ChevronLeft, Clock3, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { EmptyState } from '../components/States'
import { api } from '../lib/api'
import { formatDate, readingTime } from '../lib/format'
import type { Article } from '../types'

export function ArticlePage() {
  const { slug = '' } = useParams()
  const { user } = useAuth()
  const [article, setArticle] = useState<Article | null>(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => { api.article(slug).then(setArticle).catch((err) => setError(err.message)) }, [slug])

  async function save() {
    if (!user || !article) return
    await api.addBookmark(article.id)
    setSaved(true)
  }

  if (error) return <div className="page-width article-state"><EmptyState title="Berita tidak ditemukan" text={error} /></div>
  if (!article) return <div className="article-loading"><i /><i /><i /></div>

  return <article className="article-page">
    <div className="article-top page-width">
      <Link to="/" className="back-link"><ChevronLeft /> Kembali ke beranda</Link>
      <span className="category-label" style={{ color: article.categoryColor }}>{article.categoryName}</span>
      <h1>{article.title}</h1>
      <p className="article-deck">{article.excerpt}</p>
      <div className="article-byline"><div><b>{article.authorName}</b><span>{formatDate(article.publishedAt)} · <Clock3 size={14} /> {readingTime(article.content)}</span></div><div className="article-actions"><button onClick={() => navigator.share?.({ title: article.title, url: location.href })}><Share2 /> Bagikan</button>{user ? <button onClick={save}>{saved ? <Check /> : <Bookmark />} {saved ? 'Tersimpan' : 'Simpan'}</button> : <Link to="/login"><Bookmark /> Masuk untuk simpan</Link>}</div></div>
    </div>
    <figure className="article-figure"><img src={article.imageUrl} alt="" /><figcaption>Ilustrasi berita pilihan redaksi Lensa.</figcaption></figure>
    <div className="article-body">{article.content?.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    <div className="article-end page-width"><span>LENSA</span><p>Berita ini disusun dengan prinsip akurasi, keberimbangan, dan konteks.</p></div>
  </article>
}
