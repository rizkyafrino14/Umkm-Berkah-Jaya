import { useEffect } from 'react'

export const batas = (n) => Math.min(Math.max(n, 0), 1)
export const halus = (a, b, x) => {
  const t = batas((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// Memanggil gambar(kemajuan, detik) tiap frame selama bagian ini terlihat.
// Kemajuan mengejar posisi gulir dengan lembut.
export function useGulirHalus(ref, siapkan) {
  useEffect(() => {
    const el = ref.current
    const tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const { gambar, buang } = siapkan(el)
    let nilai = null
    let lalu = 0
    let frame = 0
    const putar = (waktu) => {
      frame = requestAnimationFrame(putar)
      const dt = Math.min((waktu - lalu) / 1000, 0.05)
      lalu = waktu
      const { top, height } = el.getBoundingClientRect()
      if (top > window.innerHeight || top + height < 0) return
      const tuju = batas(-top / (height - window.innerHeight))
      if (nilai === null || tenang) nilai = tuju
      else nilai += (tuju - nilai) * (1 - Math.exp(-dt * 6))
      gambar(nilai, waktu / 1000)
    }
    frame = requestAnimationFrame(putar)
    return () => {
      cancelAnimationFrame(frame)
      buang?.()
    }
  }, [ref, siapkan])
}
