import { useEffect } from 'react'

export const batas = (n) => Math.min(Math.max(n, 0), 1)
export const halus = (a, b, x) => {
  const t = batas((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// Memanggil gambar(kemajuan, detik) tiap frame selama bagian ini terlihat.
// Kemajuan mengejar posisi gulir dengan lembut.
export function useGulirHalus(ref, siapkan, jumlahAdegan = 0) {
  useEffect(() => {
    const el = ref.current
    const tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sentuh = window.matchMedia('(pointer: coarse)').matches
    const { gambar, buang } = siapkan(el)
    let nilai = null
    let lalu = 0
    let frame = 0
    let sentuhanAwal = null
    let timerJepret = 0
    const putar = (waktu) => {
      frame = requestAnimationFrame(putar)
      const dt = Math.min((waktu - lalu) / 1000, 0.05)
      lalu = waktu
      const { top, height } = el.getBoundingClientRect()
      if (top > window.innerHeight || top + height < 0) return
      const tuju = batas(-top / (height - window.innerHeight))
      if (nilai === null || tenang) nilai = tuju
      else nilai += (tuju - nilai) * (1 - Math.exp(-dt * (sentuh ? 18 : 6)))
      gambar(nilai, waktu / 1000)
    }

    const mulaiSentuh = (event) => {
      if (!sentuh || jumlahAdegan < 2 || !event.touches?.length) return
      const { top, height } = el.getBoundingClientRect()
      if (top > window.innerHeight * 0.65 || top + height < window.innerHeight * 0.35) return
      const posisi = batas(-top / (height - window.innerHeight)) * (jumlahAdegan - 1)
      const touch = event.touches[0]
      sentuhanAwal = { y: touch.clientY, waktu: performance.now(), adegan: Math.round(posisi) }
      window.clearTimeout(timerJepret)
    }

    const selesaiSentuh = (event) => {
      if (!sentuh || !sentuhanAwal || !event.changedTouches?.length) return
      const awal = sentuhanAwal
      sentuhanAwal = null
      const jarak = event.changedTouches[0].clientY - awal.y
      if (performance.now() - awal.waktu > 500 || Math.abs(jarak) < 32) return

      const arah = jarak < 0 ? 1 : -1
      const adegan = awal.adegan + arah
      if (adegan < 0 || adegan >= jumlahAdegan) return

      timerJepret = window.setTimeout(() => {
        const { top, height } = el.getBoundingClientRect()
        const langkah = (height - window.innerHeight) / (jumlahAdegan - 1)
        window.scrollTo({
          top: window.scrollY + top + langkah * adegan,
          behavior: tenang ? 'auto' : 'smooth',
        })
      }, 60)
    }

    el.addEventListener('touchstart', mulaiSentuh, { passive: true })
    el.addEventListener('touchend', selesaiSentuh, { passive: true })
    frame = requestAnimationFrame(putar)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timerJepret)
      el.removeEventListener('touchstart', mulaiSentuh)
      el.removeEventListener('touchend', selesaiSentuh)
      buang?.()
    }
  }, [ref, siapkan, jumlahAdegan])
}
