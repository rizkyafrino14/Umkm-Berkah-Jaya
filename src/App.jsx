import { useEffect, useState } from 'react'
import Cerita from './Cerita.jsx'
import Pameran from './Pameran.jsx'
import Kalkulator from './Kalkulator.jsx'
import { Produk, CaraPesan, Kisah, Resep, Info, Penutup } from './Sections.jsx'
import { produk, terapkanKonten, terapkanProduk, usaha } from './data.js'
import { api } from './lib/api.js'
import { linkWa } from './ui.jsx'
import { useMuncul } from './muncul.js'
import OrderPage from './pages/OrderPage.jsx'
import TrackOrderPage from './pages/TrackOrderPage.jsx'
import ResellerPage from './pages/ResellerPage.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { PemilihTema, useTema } from './lib/tema.jsx'
import { useScrollShrink } from './lib/useScrollShrink.js'
import { useMedia } from './lib/useMedia.js'

const navLinks = [
  ['Beranda', '#atas'],
  ['Produk', '#produk'],
  ['Resep', '#resep'],
  ['Cek Pesanan', '#/cek-pesanan'],
  ['Reseller', '#/reseller'],
]

const menuMobile = [
  ['Beranda', '#atas'],
  ['Cerita', '#cerita'],
  ['Kreasi', '#kreasi'],
  ['Produk', '#produk'],
  ['Kalkulator', '#hitung'],
  ['Kisah', '#kisah'],
  ['Resep', '#resep'],
  ['Cek Pesanan', '#/cek-pesanan'],
  ['Reseller', '#/reseller'],
]

function Header({ tema, setTema }) {
  const [buka, setBuka] = useState(false)
  const desktop = useMedia('(min-width: 1024px)')
  const shrunk = useScrollShrink({ active: desktop })
  const ringkas = shrunk && !buka

  // Tutup drawer saat layar melebar ke desktop.
  useEffect(() => {
    if (desktop) setBuka(false)
  }, [desktop])

  // Tutup drawer dengan tombol Escape.
  useEffect(() => {
    if (!buka) return
    const onKey = (e) => {
      if (e.key === 'Escape') setBuka(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [buka])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 md:top-4 md:px-6">
      <div
        className={`pointer-events-auto mx-auto flex h-14 w-full items-center overflow-hidden rounded-full border border-garis bg-arang/90 shadow-lg backdrop-blur-md transition-[max-width,padding,gap,box-shadow] duration-300 ease-halus ${
          ringkas
            ? 'max-w-[13.5rem] justify-center gap-0 px-4'
            : 'max-w-6xl justify-between gap-2 px-4 md:px-5'
        }`}
      >
        <a href="#atas" className="inline-flex shrink-0 items-center gap-2.5 font-hias text-xl font-semibold whitespace-nowrap md:text-2xl">
          <img src={usaha.logo || '/logo-bj.png'} alt="" width="34" height="34" className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9" />
          <span>{usaha.nama}</span>
        </a>

        <div
          aria-hidden={ringkas || undefined}
          inert={ringkas ? true : undefined}
          className={`flex min-w-0 items-center gap-2 transition-[max-width,opacity,transform] duration-300 ease-halus ${
            ringkas
              ? 'pointer-events-none max-w-0 -translate-x-1 opacity-0'
              : 'max-w-[52rem] translate-x-0 opacity-100'
          }`}
        >
          <nav
            aria-label="Menu utama"
            className="hidden items-center gap-1 rounded-full border border-garis bg-kopi/65 p-1 text-xs whitespace-nowrap lg:flex"
          >
            {navLinks.map(([teks, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-1.5 font-medium text-krem/75 transition-colors duration-200 ease-halus hover:bg-krem/5 hover:text-krem"
              >
                {teks}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <PemilihTema tema={tema} setTema={setTema} />
            <a
              href="#/pesan"
              className="hidden min-h-10 items-center gap-1.5 rounded-full bg-merah px-4 text-xs font-medium whitespace-nowrap text-krem shadow-sm transition-[transform,filter] duration-200 ease-halus hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] sm:inline-flex"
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
              className="grid h-11 w-11 place-items-center rounded-full border border-garis text-krem transition-[color,background-color,border-color,transform] duration-200 ease-halus hover:border-aksen/60 hover:bg-kopi/60 active:scale-95 lg:hidden"
            >
              <span className="relative grid h-5 w-5 place-items-center" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  className={`absolute h-5 w-5 transition-[opacity,transform] duration-300 ease-halus ${
                    buka ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  className={`absolute h-5 w-5 transition-[opacity,transform] duration-300 ease-halus ${
                    buka ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav
        id="menu-hp"
        aria-label="Menu ponsel"
        data-buka={buka ? 'true' : 'false'}
        inert={buka ? undefined : true}
        className="menu-layar mx-auto mt-2 flex max-h-[calc(100svh-5rem)] max-w-6xl flex-col overflow-y-auto rounded-3xl border border-garis bg-arang/95 p-3 shadow-2xl backdrop-blur-md lg:hidden"
      >
        <div className="flex flex-col gap-0.5">
          {menuMobile.map(([teks, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setBuka(false)}
              className="flex min-h-12 items-center rounded-2xl px-4 text-sm font-medium text-krem/85 transition-colors duration-200 ease-halus hover:bg-kopi/60 hover:text-aksen active:bg-kopi/70"
            >
              {teks}
            </a>
          ))}
        </div>
        <div className="mt-2 border-t border-garis p-1 pt-3">
          <a
            href="#/pesan"
            onClick={() => setBuka(false)}
            className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-full bg-merah px-5 text-sm font-semibold text-krem shadow-sm transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]"
          >
            <span>Pesan</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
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
  const [, setContentVersion] = useState(0)

  useEffect(() => {
    let active = true
    const refreshContent = async () => {
      try {
        const results = await Promise.allSettled([api.getSiteContent(), api.getProducts()])
        if (!active) return
        if (results[0].status === 'fulfilled') terapkanKonten(results[0].value.data)
        if (results[1].status === 'fulfilled') {
          const featured = terapkanProduk(results[1].value.data)
          if (featured) setPilihan(featured.id)
        }
        setContentVersion((version) => version + 1)
      } catch {
        // Website tetap memakai konten bawaan jika API tidak tersedia.
      }
    }
    const onContentUpdated = () => refreshContent()
    refreshContent()
    window.addEventListener('site-content-updated', onContentUpdated)
    return () => {
      active = false
      window.removeEventListener('site-content-updated', onContentUpdated)
    }
  }, [])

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
        className="fixed right-4 bottom-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-merah text-krem ring-1 ring-krem/20 shadow-lg shadow-black/35 transition-[transform,filter] duration-200 ease-halus hover:scale-105 hover:brightness-110 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      </a>
    </div>
  )
}
