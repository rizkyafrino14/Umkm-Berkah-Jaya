import { useEffect, useState } from 'react'

/**
 * Memantau media query (mis. lebar layar) dengan aman untuk SSR.
 */
export function useMedia(query) {
  const [cocok, setCocok] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia(query)
    const ubah = () => setCocok(mq.matches)
    ubah()
    mq.addEventListener('change', ubah)
    return () => mq.removeEventListener('change', ubah)
  }, [query])

  return cocok
}
