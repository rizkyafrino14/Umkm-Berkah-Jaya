import { useEffect, useRef, useState } from 'react'

export const daftarTema = [
  { id: 'gelap', nama: 'Kopi Espresso', ket: 'Gelap hangat', bg: '#120f0d', aksen: '#d9a566', teks: '#f3ece0' },
  { id: 'kopi', nama: 'Krem & Kopi', ket: 'Terang hangat klasik', bg: '#FAF5EC', aksen: '#261A12', teks: '#9A6324' },
  { id: 'terracotta', nama: 'Kertas & Terracotta', ket: 'Terang bata & pasir', bg: '#FCF9F5', aksen: '#C24D2C', teks: '#2D1E18' },
  { id: 'daun', nama: 'Gading & Daun Pisang', ket: 'Terang hijau alami', bg: '#F4F7F2', aksen: '#2F6B3B', teks: '#1C3320' },
]

const idValid = new Set(daftarTema.map((t) => t.id))

export function bacaTemaAwal() {
  if (typeof window === 'undefined') return 'gelap'
  const simpan = window.localStorage.getItem('tema')
  if (simpan === 'terang') return 'kopi'
  return idValid.has(simpan) ? simpan : 'gelap'
}

export function terapkanTema(tema) {
  if (typeof document === 'undefined') return
  if (tema === 'gelap') {
    delete document.documentElement.dataset.tema
  } else {
    document.documentElement.dataset.tema = tema
  }
}

export function useTema() {
  const [tema, setTema] = useState(bacaTemaAwal)

  useEffect(() => {
    terapkanTema(tema)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('tema', tema)
    }
  }, [tema])

  return [tema, setTema]
}

export function PemilihTema({ tema, setTema }) {
  const [terbuka, setTerbuka] = useState(false)
  const ref = useRef(null)
  const aktif = daftarTema.find((t) => t.id === tema) || daftarTema[0]

  useEffect(() => {
    if (!terbuka) return
    const klikLuar = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setTerbuka(false)
    }
    const tekanEsc = (e) => {
      if (e.key === 'Escape') setTerbuka(false)
    }
    document.addEventListener('pointerdown', klikLuar)
    document.addEventListener('keydown', tekanEsc)
    return () => {
      document.removeEventListener('pointerdown', klikLuar)
      document.removeEventListener('keydown', tekanEsc)
    }
  }, [terbuka])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setTerbuka((v) => !v)}
        aria-expanded={terbuka}
        aria-haspopup="menu"
        aria-label={`Ganti tema (saat ini: ${aktif.nama})`}
        title={`Tema: ${aktif.nama}`}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-garis px-3 text-xs font-medium text-krem/90 transition-colors hover:border-aksen/60 hover:bg-arang hover:text-krem"
      >
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 rounded-full border border-garis"
          style={{ background: `linear-gradient(135deg, ${aktif.bg} 50%, ${aktif.aksen} 50%)` }}
        />
        <span className="hidden sm:inline">Tema</span>
      </button>

      {terbuka && (
        <div
          role="menu"
          aria-label="Pilih tema warna"
          className="absolute right-0 mt-2 w-60 rounded-2xl border border-garis bg-arang p-1.5 shadow-2xl"
        >
          {daftarTema.map((item) => {
            const terpilih = item.id === tema
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={terpilih}
                onClick={() => {
                  setTema(item.id)
                  setTerbuka(false)
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  terpilih ? 'bg-krem/10 text-krem' : 'text-krem/80 hover:bg-krem/5 hover:text-krem'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 rounded-full border border-garis shadow-inner"
                  style={{ background: `linear-gradient(135deg, ${item.bg} 52%, ${item.aksen} 52%)` }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-krem">{item.nama}</span>
                  <span className="block truncate text-[11px] text-krem/60">{item.ket}</span>
                </span>
                {terpilih && (
                  <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-aksen" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42-.004L3.29 9.21a1 1 0 1 1 1.42-1.408l4.044 4.076 6.536-6.582a1 1 0 0 1 1.414-.006Z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
