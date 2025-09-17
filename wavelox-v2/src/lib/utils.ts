export function formatDate(d?: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString()
}

