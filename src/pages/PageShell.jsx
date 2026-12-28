import { useEffect, useState } from 'react'
import { usaha } from '../data.js'
import { PemilihTema, useTema } from '../lib/tema.jsx'
import { useScrollShrink } from '../lib/useScrollShrink.js'
import { useMedia } from '../lib/useMedia.js'
import './pages.css'

const navItems = [
  ['Beranda', '#/'],
  ['Pesan', '#/pesan'],
  ['Cek Pesanan', '#/cek-pesanan'],
  ['Reseller', '#/reseller'],
]

export function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="bj-spin inline-block h-4 w-4 rounded-full border-2 border-current border-t-transparent"
    />
  )
}

export default function PageShell({ active = '', eyebrow, title, accent, subtitle, children, wide = false, adminPanel = false }) {
  const [buka, setBuka] = useState(false)
  const [tema, setTema] = useTema()
  const desktop = useMedia('(min-width: 768px)')
  const shrunk = useScrollShrink({ active: desktop })
  const ringkas = shrunk && !buka

  // Tutup drawer saat layar melebar atau saat tombol Escape ditekan.
  useEffect(() => {
    if (desktop) setBuka(false)
  }, [desktop])

  useEffect(() => {
    if (!buka) return
    const onKey = (e) => {
      if (e.key === 'Escape') setBuka(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [buka])

  return (
    <div className="min-h-screen bg-kopi text-krem">
      {adminPanel ? (
        <header className="fixed inset-x-0 top-3 z-40 px-4 md:top-4 md:px-6">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-garis bg-arang/90 px-4 shadow-lg backdrop-blur-md md:px-5">
            <a href="#/" className="inline-flex min-w-0 items-center gap-2.5 font-hias text-xl font-semibold text-krem md:text-2xl">
              <img src={usaha.logo || '/logo-bj.png'} alt="" width="34" height="34" className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9" />
              <span className="truncate">{usaha.nama}<span className="ml-2 hidden font-sans text-xs font-medium text-krem/55 sm:inline">· Panel Pengelola</span></span>
            </a>
            <a href="#/" className="shrink-0 rounded-full border border-garis px-4 py-2 text-xs font-medium text-krem/80 transition-colors hover:border-aksen hover:text-aksen">Lihat Website</a>
          </div>
        </header>
      ) : (
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 md:top-4 md:px-6">
        <div
          className={`pointer-events-auto mx-auto flex h-14 w-full items-center overflow-hidden rounded-full border border-garis bg-arang/90 shadow-lg backdrop-blur-md transition-[max-width,padding,gap,box-shadow] duration-300 ease-halus ${
            ringkas
              ? 'max-w-[13.5rem] justify-center gap-0 px-4'
              : 'max-w-6xl justify-between gap-2 px-4 md:px-5'
          }`}
        >
          <a href="#/" className="inline-flex shrink-0 items-center gap-2.5 font-hias text-xl font-semibold whitespace-nowrap md:text-2xl">
            <img src={usaha.logo || '/logo-bj.png'} alt="" width="34" height="34" className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9" />
            <span>{usaha.nama}</span>
          </a>

          <div
            aria-hidden={ringkas || undefined}
            inert={ringkas ? true : undefined}
            className={`flex min-w-0 items-center gap-2 transition-[max-width,opacity,transform] duration-300 ease-halus ${
              ringkas
                ? 'pointer-events-none max-w-0 -translate-x-1 opacity-0'
                : 'max-w-[40rem] translate-x-0 opacity-100'
            }`}
          >
            <nav
              aria-label="Menu halaman"
              className="hidden items-center gap-1 rounded-full border border-garis bg-kopi/65 p-1 text-xs whitespace-nowrap md:flex"
            >
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors duration-200 ease-halus ${
                    active === label
                      ? 'bg-aksen text-kopi shadow-sm'
                      : 'text-krem/75 hover:bg-krem/5 hover:text-krem'
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <PemilihTema tema={tema} setTema={setTema} />
              <button
                type="button"
                onClick={() => setBuka(!buka)}
                aria-expanded={buka}
                aria-controls="menu-halaman-hp"
                aria-label={buka ? 'Tutup menu' : 'Buka menu'}
                className="grid h-11 w-11 place-items-center rounded-full border border-garis text-krem transition-[color,background-color,border-color,transform] duration-200 ease-halus hover:border-aksen/60 hover:bg-kopi/60 active:scale-95 md:hidden"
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
          id="menu-halaman-hp"
          aria-label="Menu ponsel"
          data-buka={buka ? 'true' : 'false'}
          inert={buka ? undefined : true}
          className="menu-layar mx-auto mt-2 flex max-h-[calc(100svh-5rem)] max-w-6xl flex-col overflow-y-auto rounded-3xl border border-garis bg-arang/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-0.5">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setBuka(false)}
                className={`flex min-h-12 items-center rounded-2xl px-4 text-sm font-medium transition-colors duration-200 ease-halus ${
                  active === label
                    ? 'bg-aksen text-kopi'
                    : 'text-krem/85 hover:bg-kopi/60 hover:text-aksen active:bg-kopi/70'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>
      )}

      <main className="bj-hero-band px-5 pt-28 pb-16 sm:px-8">
        <div className={`bj-fade-in mx-auto ${wide ? 'max-w-6xl' : 'max-w-3xl'}`}>
          {(eyebrow || title) && (
            <div className="mb-10 border-l-2 border-aksen pl-5">
              {eyebrow && (
                <p className="font-sans text-xs font-semibold tracking-[0.18em] text-aksen uppercase">
                  {eyebrow}
                </p>
              )}
              {title && (
                <h1 className="mt-2.5 text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.98] font-medium text-krem">
                  {title} {accent && <span className="emas text-aksen">{accent}</span>}
                </h1>
              )}
              {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-krem/70">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      </main>

      {!adminPanel && <section className="bj-krem-strip px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-hias text-xl font-semibold text-kopi">Butuh bantuan cepat?</p>
            <p className="text-kopi/70">Hubungi kami langsung untuk pesanan mendadak atau jumlah khusus.</p>
          </div>
          <a
            href={`https://wa.me/${usaha.whatsapp}?text=${encodeURIComponent(`Halo ${usaha.nama}, saya butuh bantuan terkait pesanan.`)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-merah px-6 text-sm font-medium text-krem transition-[transform,filter] duration-200 ease-halus hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
          >
            Chat WhatsApp
          </a>
        </div>
      </section>}

      <footer className="border-t border-garis bg-kopi px-5 py-8 text-sm text-krem/55 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>{adminPanel ? `Panel Pengelola · © 2026 ${usaha.nama}` : `© 2026 ${usaha.nama} — ${usaha.kota}.`}</p>
          {!adminPanel && <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#/" className="transition-colors duration-200 ease-halus hover:text-aksen">Beranda</a>
            <a href="#/pesan" className="transition-colors duration-200 ease-halus hover:text-aksen">Pesan</a>
            <a href="#/cek-pesanan" className="transition-colors duration-200 ease-halus hover:text-aksen">Cek Pesanan</a>
            <a href="#/reseller" className="transition-colors duration-200 ease-halus hover:text-aksen">Reseller</a>
            <a href="#/admin" className="transition-colors duration-200 ease-halus hover:text-aksen">Admin</a>
          </div>}
        </div>
      </footer>
    </div>
  )
}
