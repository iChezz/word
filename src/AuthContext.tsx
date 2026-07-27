import {
  AuthError,
  getUser,
  handleAuthCallback,
  login,
  logout,
  signup,
} from '@netlify/identity'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { User } from './types'

interface AuthValue {
  user: User | null
  loading: boolean
  isAdmin: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<string>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function hydrate() {
      try {
        const callback = await handleAuthCallback()
        setUser(callback?.user ?? (await getUser()))
      } catch {
        setUser(await getUser())
      } finally {
        setLoading(false)
      }
    }
    hydrate()
  }, [])

  const value = useMemo<AuthValue>(() => ({
    user,
    loading,
    isAdmin: Boolean(user?.roles?.includes('admin') || user?.role === 'admin'),
    async signIn(email, password) {
      try {
        setUser(await login(email, password))
      } catch (error) {
        if (error instanceof AuthError && error.status === 401) {
          throw new Error('Email atau kata sandi tidak sesuai.', { cause: error })
        }
        throw error
      }
    },
    async signUp(name, email, password) {
      const nextUser = await signup(email, password, { full_name: name })
      if (nextUser.confirmedAt) {
        setUser(nextUser)
        return 'Akun berhasil dibuat.'
      }
      return 'Akun dibuat. Periksa email untuk konfirmasi.'
    },
    async signOut() {
      await logout()
      setUser(null)
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth harus berada di dalam AuthProvider')
  return value
}
