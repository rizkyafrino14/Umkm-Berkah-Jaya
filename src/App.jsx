import { useEffect, useRef, useState } from 'react'
import Cerita from './Cerita.jsx'
import Pameran from './Pameran.jsx'
import Kalkulator from './Kalkulator.jsx'
import { Produk, CaraPesan, Kisah, Resep, Info, Penutup } from './Sections.jsx'
import { produk, usaha } from './data.js'
import { linkWa } from './ui.jsx'
import { useMuncul } from './muncul.js'
import OrderPage from './pages/OrderPage.jsx'
import TrackOrderPage from './pages/TrackOrderPage.jsx'
import ResellerPage from './pages/ResellerPage.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { PemilihTema, useTema } from './lib/tema.jsx'
import { useScrollShrink } from './lib/useScrollShrink.js'

const menuJelajahi = [
  ['Cerita', '#cerita', 'Kenalan dengan Berkah Jaya'],
  ['Kreasi', '#kreasi', 'Inspirasi olahan kulit & dimsum'],
  ['Kisah', '#kisah', 'Perjalanan produksi kami di Tengaran'],
  ['Resep', '#resep', 'Panduan membuat dimsum di rumah'],
]

const menuUtama = [
  ['Produk', '#produk'],
  ['Kalkulator', '#hitung'],
  ['Cek Pesanan', '#/cek-pesanan'],
  ['Reseller', '#/reseller'],
]

const menuMobile = [
  ['Cerita', '#cerita'],
  ['Kreasi', '#kreasi'],
  ['Produk', '#produk'],
  ['Kalkulator', '#hitung'],
  ['Kisah', '#kisah'],
  ['Resep', '#resep'],
  ['Pesan', '#/pesan'],
  ['Cek Pesanan', '#/cek-pesanan'],
  ['Reseller', '#/reseller'],
]

function Header({ tema, setTema }) {
  const [buka, setBuka] = useState(false)
  const shrunk = useScrollShrink()

  const navLinks = [
    ['Beranda', '#atas'],
    ['Produk', '#produk'],
    ['Resep', '#resep'],
    ['Cek Pesanan', '#/cek-pesanan'],
    ['Reseller', '#/reseller'],
  ]

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 md:top-4 md:px-6">
      <div
        className={`pointer-events-auto mx-auto flex h-14 items-center justify-between rounded-full border border-garis bg-arang/90 shadow-lg backdrop-blur-md transition-all duration-300 ${
          shrunk && !buka ? 'w-fit gap-3 px-4' : 'w-full max-w-6xl px-4 md:px-5'
        }`}
      >
        <a href="#atas" className="inline-flex shrink-0 items-center gap-2.5 font-hias text-xl font-semibold whitespace-nowrap md:text-2xl">
          <img src="/logo-bj.png" alt="" width="34" height="34" className="h-8 w-8 shrink-0 md:h-9 md:w-9" />
          <span>{usaha.nama}</span>
        </a>

        {(!shrunk || buka) && (
          <>
            <nav
              aria-label="Menu utama"
              className="hidden items-center gap-1 rounded-full border border-garis bg-kopi/65 p-1 text-xs whitespace-nowrap lg:flex"
            >
              {navLinks.map(([teks, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full px-4 py-1.5 font-medium text-krem/75 transition-colors hover:bg-krem/5 hover:text-krem"
                >
                  {teks}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <PemilihTema tema={tema} setTema={setTema} />
              <a
                href="#/pesan"
                className="hidden min-h-9 items-center gap-1.5 rounded-full bg-merah px-4 text-xs font-medium whitespace-nowrap text-krem shadow-sm transition hover:scale-[1.02] hover:brightness-110 sm:inline-flex"
              >
                <span>Pesan</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => setBuka(!buka)}
                aria-expanded={buka}
                aria-controls="menu-hp"
                aria-label={buka ? 'Tutup menu' : 'Buka menu'}
                className="grid h-10 w-10 place-items-center rounded-full border border-garis text-krem transition-colors hover:border-aksen/60 hover:bg-kopi/60 lg:hidden"
              >
                {buka ? (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {buka && (
        <nav
          id="menu-hp"
          aria-label="Menu ponsel"
          className="pointer-events-auto mx-auto mt-2 flex max-h-[calc(100svh-5rem)] max-w-6xl flex-col overflow-y-auto rounded-3xl border border-garis bg-arang/95 p-3 shadow-2xl backdrop-blur-md lg:hidden"
        >
          {menuMobile.map(([teks, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setBuka(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-krem/85 transition-colors hover:bg-kopi/60 hover:text-aksen"
            >
              {teks}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function readRoute() {
  if (typeof window === 'undefined') return '/'
  const hash = window.location.hash || ''
  if (!hash.startsWith('#/')) return '/'
  return hash.slice(1).split('?')[0] || '/'
}

export default function App() {
  useMuncul()
  const [pilihan, setPilihan] = useState(produk.find((x) => x.unggulan).id)
  const [route, setRoute] = useState(readRoute)
  const [tema, setTema] = useTema()

  useEffect(() => {
    const onHash = () => {
      const next = readRoute()
      setRoute(next)
      if (next !== '/') window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === '/pesan') return <OrderPage />
  if (route === '/cek-pesanan') return <TrackOrderPage />
  if (route === '/reseller') return <ResellerPage />
  if (route === '/admin') return <AdminDashboard />

  return (
    <div id="atas">
      <Header tema={tema} setTema={setTema} />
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
