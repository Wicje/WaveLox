import { useEffect } from 'react'

export function useTheme() {
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-red', '#DC2626')
  }, [])
}

