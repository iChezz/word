import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import { Layout } from './components/Layout'
import { AdminDashboard } from './pages/AdminDashboard'
import { ArticlePage } from './pages/ArticlePage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { UserDashboard } from './pages/UserDashboard'

function PublicRoute({ children }: { children: React.ReactNode }) {
  return <Layout>{children}</Layout>
}

export default function App() {
  return <BrowserRouter><AuthProvider><Routes>
    <Route path="/" element={<PublicRoute><HomePage /></PublicRoute>} />
    <Route path="/berita/:slug" element={<PublicRoute><ArticlePage /></PublicRoute>} />
    <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
    <Route path="/dashboard" element={<PublicRoute><UserDashboard /></PublicRoute>} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="*" element={<PublicRoute><HomePage /></PublicRoute>} />
  </Routes></AuthProvider></BrowserRouter>
}
