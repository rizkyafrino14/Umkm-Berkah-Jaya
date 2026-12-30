import { useEffect, useState } from 'react'

/**
 * Ringkas saat halaman bergerak dan lebarkan kembali setelah scroll berhenti.
 */
export function useScrollShrink({ threshold = 12, active = true, idleDelay = 800 } = {}) {
  const [shrunk, setShrunk] = useState(false)

  useEffect(() => {
    if (!active) {
      setShrunk(false)
      return
    }
    if (typeof window === 'undefined') return
    let timer = 0
    const onScroll = () => {
      window.clearTimeout(timer)
      setShrunk(window.scrollY > threshold)
      timer = window.setTimeout(() => setShrunk(false), idleDelay)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }, [threshold, active, idleDelay])

  return shrunk
}
