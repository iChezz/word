import { getUser, type User } from '@netlify/identity'

export async function requireUser(): Promise<User> {
  const user = await getUser()
  if (!user) throw new Response('Anda perlu masuk terlebih dahulu.', { status: 401 })
  return user
}

export async function requireAdmin(): Promise<User> {
  const user = await requireUser()
  if (!user.roles?.includes('admin') && user.role !== 'admin') {
    throw new Response('Akses admin diperlukan.', { status: 403 })
  }
  return user
}

export function errorResponse(error: unknown) {
  if (error instanceof Response) {
    return Response.json({ message: 'Permintaan tidak dapat diproses.' }, { status: error.status })
  }
  console.error(error)
  return Response.json({ message: 'Terjadi kesalahan pada server.' }, { status: 500 })
}
