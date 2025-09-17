import { useEffect, useState } from 'react'

export default function useInView(selector = '.in-view') {
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = document.querySelector(selector)
    if (!el) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && setActive(true))
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [selector])
  return active
}

