import { BookmarkX, LogOut, Newspaper } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { ArticleCard } from '../components/ArticleCard'
import { EmptyState, LoadingGrid } from '../components/States'
import { api } from '../lib/api'
import type { Article } from '../types'

export function UserDashboard() {
  const { user, loading, isAdmin, signOut } = useAuth()
  const [bookmarks, setBookmarks] = useState<Article[]>([])
  const [fetching, setFetching] = useState(true)

  useEffect(() => { if (user) api.bookmarks().then(setBookmarks).finally(() => setFetching(false)) }, [user])
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  if (isAdmin) return <Navigate to="/admin" replace />

  async function remove(id: number) { await api.removeBookmark(id); setBookmarks((items) => items.filter((item) => item.id !== id)) }

  return <div className="dashboard-page page-width">
    <aside className="dashboard-sidebar"><div className="profile-mark">{(user.name || user.email || 'P').charAt(0).toUpperCase()}</div><h2>{user.name || 'Pembaca Lensa'}</h2><p>{user.email}</p><nav><a className="active"><Newspaper /> Berita Tersimpan</a></nav><button onClick={signOut}><LogOut /> Keluar</button></aside>
    <section className="dashboard-content"><div className="dashboard-heading"><div><span>RUANG PEMBACA</span><h1>Berita Tersimpan</h1><p>Koleksi bacaan yang ingin Anda kunjungi kembali.</p></div><b>{bookmarks.length.toString().padStart(2, '0')}</b></div>
      {fetching ? <LoadingGrid /> : bookmarks.length === 0 ? <EmptyState title="Belum ada berita tersimpan" text="Gunakan tombol Simpan pada halaman berita untuk membangun koleksi Anda." /> : <div className="saved-grid">{bookmarks.map((article) => <div className="saved-item" key={article.id}><ArticleCard article={article} /><button onClick={() => remove(article.id)}><BookmarkX /> Hapus dari simpanan</button></div>)}</div>}
    </section>
  </div>
}
