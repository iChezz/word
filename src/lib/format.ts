export function formatDate(value?: string | null) {
  if (!value) return 'Belum diterbitkan'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}

export function readingTime(content?: string) {
  const words = content?.trim().split(/\s+/).length ?? 350
  return `${Math.max(2, Math.ceil(words / 180))} menit baca`
}
