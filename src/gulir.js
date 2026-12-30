import { useEffect } from 'react'

export const batas = (n) => Math.min(Math.max(n, 0), 1)
export const halus = (a, b, x) => {
  const t = batas((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// Posisi adegan mengikuti gulir halaman. Pada layar sentuh, gambar dirender
// ketika posisi berubah agar browser tetap leluasa menangani gulir alami.
export function useGulirHalus(ref, siapkan) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sentuh = window.matchMedia('(pointer: coarse)').matches
    const { gambar, buang } = siapkan(el)
    let nilai = null
    let lalu = 0
    let waktuAdegan = 0
    let frame = 0
    let terlihat = true

    const jadwalkan = () => {
      if (!frame && terlihat) frame = requestAnimationFrame(putar)
    }

    const putar = (waktu) => {
      frame = 0
      if (!terlihat) return
      if (sentuh && lalu && waktu - lalu < 1000 / 30) {
        jadwalkan()
        return
      }
      const dt = lalu ? Math.min((waktu - lalu) / 1000, 0.05) : 1 / 60
      lalu = waktu
      waktuAdegan += dt
      const { top, height } = el.getBoundingClientRect()
      if (top > window.innerHeight || top + height < 0) return
      const tuju = batas(-top / Math.max(1, height - window.innerHeight))
      if (nilai === null || tenang) nilai = tuju
      else nilai += (tuju - nilai) * (1 - Math.exp(-dt * (sentuh ? 24 : 6)))
      gambar(nilai, waktuAdegan)
      if ((!sentuh && !tenang) || Math.abs(tuju - nilai) > 0.0005) jadwalkan()
    }

    const pengamat = new IntersectionObserver(([entry]) => {
      terlihat = entry.isIntersecting
      lalu = 0
      if (terlihat) jadwalkan()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }, { rootMargin: '100px' })
    pengamat.observe(el)
    window.addEventListener('scroll', jadwalkan, { passive: true })
    window.addEventListener('resize', jadwalkan)
    jadwalkan()
    return () => {
      pengamat.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', jadwalkan)
      window.removeEventListener('resize', jadwalkan)
      buang?.()
    }
  }, [ref, siapkan])
}
