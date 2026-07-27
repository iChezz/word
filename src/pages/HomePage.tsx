import { ArrowRight, Clock3 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { EmptyState, LoadingGrid } from '../components/States'
import { api } from '../lib/api'
import { formatDate, readingTime } from '../lib/format'
import type { Article } from '../types'

export function HomePage() {
  const [params] = useSearchParams()
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const query = params.toString()

  useEffect(() => {
    setLoading(true)
    api.articles(query ? `?${query}` : '')
      .then(setArticles)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [query])

  const featured = useMemo(() => articles.find((item) => item.isFeatured) ?? articles[0], [articles])
  const secondary = articles.filter((item) => item.id !== featured?.id).slice(0, 2)
  const remaining = articles.filter((item) => item.id !== featured?.id).slice(2)
  const title = params.get('search') ? `Hasil untuk “${params.get('search')}”` : params.get('category') ? `Kanal ${featured?.categoryName ?? ''}` : 'Cerita Utama'

  return (
    <>
      <section className="home-intro page-width"><p>Senin, 27 Juli 2026</p><div /><span>Jakarta · Indonesia</span></section>
      <section className="hero-section page-width">
        <div className="section-heading"><span>01</span><h1>{title}</h1><p>Dipilih redaksi untuk memberi konteks pada hari Anda.</p></div>
        {loading ? <LoadingGrid /> : error ? <EmptyState title="Kabar belum dapat dimuat" text={error} /> : !featured ? <EmptyState title="Belum ada berita" text="Coba kanal atau kata kunci lainnya." /> : (
          <div className="lead-layout">
            <article className="lead-story">
              <Link to={`/berita/${featured.slug}`} className="lead-image"><img src={featured.imageUrl} alt="" /><span>UTAMA</span></Link>
              <div className="lead-copy">
                <span className="category-label" style={{ color: featured.categoryColor }}>{featured.categoryName}</span>
                <h2><Link to={`/berita/${featured.slug}`}>{featured.title}</Link></h2>
                <p>{featured.excerpt}</p>
                <div className="article-meta"><span>{featured.authorName}</span><span>{formatDate(featured.publishedAt)}</span><span><Clock3 size={14} /> {readingTime(featured.content)}</span></div>
                <Link className="text-link" to={`/berita/${featured.slug}`}>Baca selengkapnya <ArrowRight size={17} /></Link>
              </div>
            </article>
            <div className="side-stories">{secondary.map((article) => <ArticleCard key={article.id} article={article} compact />)}</div>
          </div>
        )}
      </section>
      {remaining.length > 0 && <section className="latest-section page-width">
        <div className="section-heading horizontal"><span>02</span><h2>Kabar Terbaru</h2><p>Beragam sudut pandang, satu ruang baca.</p></div>
        <div className="story-grid">{remaining.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
      </section>}
      <section className="newsletter">
        <div><span>RINGKASAN PAGI</span><h2>Satu surat.<br />Banyak perspektif.</h2></div>
        <form onSubmit={(event) => event.preventDefault()}><p>Berita penting dan pilihan editor, dikirim setiap pagi tanpa bising.</p><div><input type="email" placeholder="alamat@email.com" aria-label="Email" /><button>Berlangganan <ArrowRight /></button></div></form>
      </section>
    </>
  )
}
