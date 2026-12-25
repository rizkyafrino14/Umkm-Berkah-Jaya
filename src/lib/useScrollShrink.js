import { useEffect, useState } from 'react'

/**
 * Mengembalikan true saat pengguna menggulir ke bawah melewati `threshold`,
 * dan false lagi saat menggulir ke atas atau kembali ke dekat atas halaman.
 * Pembaruan dijadwalkan lewat requestAnimationFrame supaya tidak memicu
 * render berulang di setiap event scroll.
 */
export function useScrollShrink({ threshold = 72, active = true } = {}) {
  const [shrunk, setShrunk] = useState(false)

  useEffect(() => {
    if (!active) {
      setShrunk(false)
      return
    }
    if (typeof window === 'undefined') return
    let terakhir = Math.max(0, window.scrollY)
    let frame = 0

    const periksa = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      if (y <= threshold) {
        setShrunk(false)
      } else {
        const delta = y - terakhir
        if (delta > 4) setShrunk(true)
        else if (delta < -4) setShrunk(false)
      }
      terakhir = y
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(periksa)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [threshold, active])

  return shrunk
}
