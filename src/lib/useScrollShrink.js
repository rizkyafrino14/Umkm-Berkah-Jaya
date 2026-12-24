import { useEffect, useState } from 'react'

/**
 * Mengembalikan true saat pengguna sedang menggulir halaman (scrollY > threshold).
 * Kembali false setelah pengguna berhenti menggulir selama `delay` ms atau kembali ke atas.
 */
export function useScrollShrink({ threshold = 40, delay = 450 } = {}) {
  const [shrunk, setShrunk] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let timer = null

    const onScroll = () => {
      if (window.scrollY <= threshold) {
        if (timer) clearTimeout(timer)
        setShrunk(false)
        return
      }
      setShrunk(true)
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        setShrunk(false)
      }, delay)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (timer) clearTimeout(timer)
    }
  }, [threshold, delay])

  return shrunk
}
