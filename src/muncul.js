import { useEffect } from 'react'

// Elemen bertanda data-muncul tampil saat masuk layar, dan siap diulang setelah
// keluar lagi lewat bawah. Disembunyikan lewat JavaScript, jadi tanpa JavaScript
// isinya tetap terbaca.
export function useMuncul() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const semua = [...document.querySelectorAll('[data-muncul]')]
    const tampil = (el) => delete el.dataset.sembunyi
    // Baru dimulai setelah elemen cukup naik, supaya gerakannya terlihat.
    const masuk = new IntersectionObserver((d) => d.forEach((x) => x.isIntersecting && tampil(x.target)), {
      rootMargin: '0px 0px -16% 0px',
    })
    const keluar = new IntersectionObserver((d) =>
      d.forEach((x) => {
        if (!x.isIntersecting && x.boundingClientRect.top > 0) x.target.dataset.sembunyi = ''
      }),
    )
    // Di ujung halaman tidak bisa digulir lagi, jadi tampilkan sisanya.
    const ujung = () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) semua.forEach(tampil)
    }
    semua.forEach((el) => {
      if (el.getBoundingClientRect().top >= innerHeight) el.dataset.sembunyi = ''
      masuk.observe(el)
      keluar.observe(el)
    })
    addEventListener('scroll', ujung, { passive: true })
    return () => {
      masuk.disconnect()
      keluar.disconnect()
      removeEventListener('scroll', ujung)
      semua.forEach(tampil)
    }
  }, [])
}
