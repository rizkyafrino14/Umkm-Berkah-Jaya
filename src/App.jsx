import { useState } from 'react'
import Cerita from './Cerita.jsx'
import Pameran from './Pameran.jsx'
import Kalkulator from './Kalkulator.jsx'
import { Produk, CaraPesan, Kisah, Resep, Info, Penutup } from './Sections.jsx'
import { produk, usaha } from './data.js'
import { linkWa } from './ui.jsx'
import { useMuncul } from './muncul.js'

const menu = [
  ['Cerita', '#cerita'],
  ['Kreasi', '#kreasi'],
  ['Produk', '#produk'],
  ['Kalkulator', '#hitung'],
  ['Kisah', '#kisah'],
  ['Resep', '#resep'],
]

function Header() {
  const [buka, setBuka] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-kopi/90 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-5 md:px-[6vw]">
        <a href="#atas" className="inline-flex items-center gap-2.5 font-hias text-2xl font-semibold">
          <img src="/logo-bj.png" alt="" width="36" height="36" className="h-9 w-9 shrink-0" />
          <span>{usaha.nama}</span>
        </a>
        <nav aria-label="Menu utama" className="hidden gap-8 text-sm text-krem/80 md:flex">
          {menu.map(([teks, href]) => (
            <a key={href} href={href} className="border-b border-transparent py-1 hover:border-krem">{teks}</a>
          ))}
        </nav>
        <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls="menu-hp" className="h-11 text-sm md:hidden">
          {buka ? 'Tutup' : 'Menu'}
        </button>
      </div>
      {buka && (
        <nav id="menu-hp" aria-label="Menu ponsel" className="flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto bg-kopi px-5 pb-4 md:hidden">
          {menu.map(([teks, href]) => (
            <a key={href} href={href} onClick={() => setBuka(false)} className="border-t border-garis py-3">{teks}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default function App() {
  useMuncul()
  const [pilihan, setPilihan] = useState(produk.find((x) => x.unggulan).id)

  return (
    <div id="atas">
      <Header />
      <main>
        <Cerita />
        <Pameran />
        <Produk pilih={setPilihan} />
        <Kalkulator pilihan={pilihan} setPilihan={setPilihan} />
        <CaraPesan />
        <Kisah />
        <Resep />
        <Info />
      </main>
      <Penutup />
      <a
        href={linkWa(`Halo ${usaha.nama}, saya mau tanya kulit dimsum.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed right-4 bottom-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-merah text-krem ring-1 ring-krem/20 shadow-lg shadow-black/35 transition hover:scale-105 hover:brightness-110"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      </a>
    </div>
  )
}
