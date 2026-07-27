import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export function LoginPage() {
  const { user, isAdmin, signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setSubmitting(true); setError(''); setMessage('')
    try {
      if (mode === 'login') {
        await signIn(form.email, form.password)
        navigate('/dashboard')
      } else {
        const result = await signUp(form.name, form.email, form.password)
        setMessage(result)
      }
    } catch (err) { setError(err instanceof Error ? err.message : 'Autentikasi gagal.') }
    finally { setSubmitting(false) }
  }

  return <div className="auth-page">
    <section className="auth-art"><div className="auth-art-copy"><span>RUANG PEMBACA</span><h1>Simpan yang penting.<br />Baca saat tepat.</h1><p>Buat koleksi berita pilihan dan kembali kapan saja saat Anda punya waktu.</p></div><div className="auth-quote">“Kita membutuhkan berita bukan hanya untuk tahu, tapi untuk mengerti.”</div></section>
    <section className="auth-panel"><div className="auth-form-wrap"><div className="auth-tabs"><button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Masuk</button><button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Daftar</button></div><h2>{mode === 'login' ? 'Selamat datang kembali.' : 'Mulai ruang baca Anda.'}</h2><p>{mode === 'login' ? 'Masuk untuk mengakses berita tersimpan.' : 'Daftar gratis, tanpa kerumitan.'}</p>
      <form onSubmit={submit}>{mode === 'register' && <label>Nama lengkap<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nama Anda" /></label>}<label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="nama@email.com" /></label><label>Kata sandi<div className="password-field"><input required minLength={6} type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Minimal 6 karakter" /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label>{error && <p className="form-error">{error}</p>}{message && <p className="form-success">{message}</p>}<button className="primary-button" disabled={submitting}>{submitting ? 'Memproses...' : mode === 'login' ? 'Masuk ke Lensa' : 'Buat akun'} <ArrowRight /></button></form>
    </div></section>
  </div>
}
