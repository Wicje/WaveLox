import { useEffect } from 'react'

export function useParallax(selector = '.parallax', speed = 0.3) {
  useEffect(() => {
    const handler = () => {
      document.querySelectorAll(selector).forEach((el: any) => {
        const s = window.scrollY
        el.style.transform = `translateY(${s * speed}px)`
      })
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [selector, speed])
}

