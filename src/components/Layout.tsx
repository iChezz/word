import { Bookmark, Menu, Search, UserRound, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()

  function submitSearch(event: React.FormEvent) {
    event.preventDefault()
    if (search.trim()) navigate(`/?search=${encodeURIComponent(search.trim())}`)
    setOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="ticker"><span>TERKINI</span><p>Berita jernih untuk memahami dunia yang terus bergerak.</p></div>
      <header className="masthead">
        <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Buka menu">
          {open ? <X /> : <Menu />}
        </button>
        <Link to="/" className="brand" aria-label="Lensa beranda">
          <span className="brand-mark">L</span>
          <span>LENSA<small>BERITA & PERSPEKTIF</small></span>
        </Link>
        <form className="header-search" onSubmit={submitSearch}>
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari kabar..." />
        </form>
        <Link className="account-link" to={user ? (isAdmin ? '/admin' : '/dashboard') : '/login'}>
          {user ? <Bookmark size={19} /> : <UserRound size={19} />}
          <span>{user ? (isAdmin ? 'Admin' : 'Simpanan') : 'Masuk'}</span>
        </Link>
      </header>
      <nav className={`main-nav ${open ? 'is-open' : ''}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>Beranda</NavLink>
        <NavLink to="/?category=nasional" onClick={() => setOpen(false)}>Nasional</NavLink>
        <NavLink to="/?category=ekonomi" onClick={() => setOpen(false)}>Ekonomi</NavLink>
        <NavLink to="/?category=teknologi" onClick={() => setOpen(false)}>Teknologi</NavLink>
        <NavLink to="/?category=gaya-hidup" onClick={() => setOpen(false)}>Gaya Hidup</NavLink>
        <NavLink to="/?category=dunia" onClick={() => setOpen(false)}>Dunia</NavLink>
      </nav>
      <main>{children}</main>
      <footer className="footer">
        <div><Link to="/" className="footer-logo">LENSA<span>.</span></Link><p>Kabar yang jernih. Konteks yang utuh.</p></div>
        <div className="footer-links"><Link to="/">Tentang</Link><Link to="/">Redaksi</Link><Link to="/">Pedoman Media</Link><Link to="/login">Akun</Link></div>
        <p className="copyright">© 2026 Lensa Media Nusantara</p>
      </footer>
    </div>
  )
}
