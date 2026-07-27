import { BarChart3, Bookmark, Edit3, FileText, LayoutDashboard, LogOut, Plus, Search, Trash2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { api } from '../lib/api'
import { formatDate } from '../lib/format'
import type { Article, ArticleInput, Category } from '../types'

const emptyForm: ArticleInput = { title: '', excerpt: '', content: '', imageUrl: '', categoryId: 1, authorName: 'Redaksi Lensa', status: 'draft', isFeatured: false }

export function AdminDashboard() {
  const { user, loading, isAdmin, signOut } = useAuth()
  const [articles, setArticles] = useState<Article[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [stats, setStats] = useState({ articles: 0, published: 0, drafts: 0, bookmarks: 0 })
  const [form, setForm] = useState<ArticleInput>(emptyForm)
  const [editingSlug, setEditingSlug] = useState<string | null>(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  async function refresh() {
    const [articleData, categoryData, statsData] = await Promise.all([api.articles('?view=admin'), api.categories(), api.adminStats()])
    setArticles(articleData); setCategories(categoryData); setStats(statsData)
  }
  useEffect(() => { if (isAdmin) refresh() }, [isAdmin])
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />

  function edit(article: Article) {
    setEditingSlug(article.slug)
    setForm({ title: article.title, slug: article.slug, excerpt: article.excerpt, content: article.content || '', imageUrl: article.imageUrl, categoryId: article.categoryId || 1, authorName: article.authorName, status: article.status || 'draft', isFeatured: Boolean(article.isFeatured), publishedAt: article.publishedAt })
    setEditorOpen(true)
  }
  async function save(event: React.FormEvent) {
    event.preventDefault(); setMessage('Menyimpan...')
    if (editingSlug) await api.updateArticle(editingSlug, form); else await api.createArticle(form)
    setMessage('Berita berhasil disimpan.'); setEditorOpen(false); setForm(emptyForm); setEditingSlug(null); await refresh()
  }
  async function remove(slug: string) {
    if (!confirm('Hapus berita ini secara permanen?')) return
    await api.deleteArticle(slug); await refresh()
  }
  const filtered = articles.filter((article) => article.title.toLowerCase().includes(search.toLowerCase()))

  return <div className="admin-shell">
    <aside className="admin-sidebar"><div className="admin-brand"><span>L</span><b>LENSA<small>NEWSROOM</small></b></div><nav><a className="active"><LayoutDashboard /> Ikhtisar</a><a><FileText /> Berita <span>{stats.articles}</span></a><a><BarChart3 /> Analitik</a></nav><div className="admin-user"><div>{(user.name || user.email || 'A').charAt(0)}</div><p><b>{user.name || 'Administrator'}</b><span>{user.email}</span></p><button onClick={signOut}><LogOut /></button></div></aside>
    <main className="admin-main"><header className="admin-header"><div><span>NEWSROOM</span><h1>Selamat bekerja, {user.name?.split(' ')[0] || 'Editor'}.</h1></div><button className="primary-button" onClick={() => { setForm(emptyForm); setEditingSlug(null); setEditorOpen(true) }}><Plus /> Tulis berita</button></header>
      <section className="stats-grid"><div><span>Total Berita</span><b>{stats.articles}</b><FileText /></div><div><span>Telah Terbit</span><b>{stats.published}</b><BarChart3 /></div><div><span>Draf</span><b>{stats.drafts}</b><Edit3 /></div><div><span>Total Simpanan</span><b>{stats.bookmarks}</b><Bookmark /></div></section>
      <section className="content-table"><div className="table-heading"><div><h2>Daftar Berita</h2><p>Kelola seluruh konten redaksi dalam satu tempat.</p></div><label><Search /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari judul..." /></label></div>
        {message && <p className="admin-message">{message}</p>}
        <div className="table-scroll"><table><thead><tr><th>Berita</th><th>Kanal</th><th>Status</th><th>Tanggal</th><th /></tr></thead><tbody>{filtered.map((article) => <tr key={article.id}><td><div className="table-article"><img src={article.imageUrl} alt="" /><div><b>{article.title}</b><span>{article.authorName}</span></div></div></td><td>{article.categoryName}</td><td><span className={`status ${article.status}`}>{article.status === 'published' ? 'Terbit' : 'Draf'}</span></td><td>{formatDate(article.publishedAt || article.createdAt)}</td><td><div className="row-actions"><button onClick={() => edit(article)}><Edit3 /></button><button onClick={() => remove(article.slug)}><Trash2 /></button></div></td></tr>)}</tbody></table></div>
      </section>
    </main>
    {editorOpen && <div className="editor-overlay"><form className="editor-panel" onSubmit={save}><div className="editor-heading"><div><span>{editingSlug ? 'SUNTING BERITA' : 'BERITA BARU'}</span><h2>{editingSlug ? 'Perbarui naskah' : 'Tulis cerita baru'}</h2></div><button type="button" onClick={() => setEditorOpen(false)}><X /></button></div><div className="editor-fields"><label className="wide">Judul<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label><label>Kanal<select value={form.categoryId} onChange={(event) => setForm({ ...form, categoryId: Number(event.target.value) })}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label>Penulis<input value={form.authorName} onChange={(event) => setForm({ ...form, authorName: event.target.value })} /></label><label className="wide">Ringkasan<textarea required rows={3} value={form.excerpt} onChange={(event) => setForm({ ...form, excerpt: event.target.value })} /></label><label className="wide">Isi berita<textarea required rows={10} value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} placeholder="Pisahkan paragraf dengan satu baris kosong." /></label><label className="wide">URL gambar<input value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} placeholder="https://..." /></label><label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as 'draft' | 'published' })}><option value="draft">Draf</option><option value="published">Terbit</option></select></label><label className="check-label"><input type="checkbox" checked={form.isFeatured} onChange={(event) => setForm({ ...form, isFeatured: event.target.checked })} /> Jadikan berita utama</label></div><div className="editor-footer"><button type="button" onClick={() => setEditorOpen(false)}>Batal</button><button className="primary-button">Simpan berita</button></div></form></div>}
  </div>
}
