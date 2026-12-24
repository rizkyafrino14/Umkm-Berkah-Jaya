import { useState } from 'react'
import { usaha } from '../data.js'
import { PemilihTema, useTema } from '../lib/tema.jsx'
import { useScrollShrink } from '../lib/useScrollShrink.js'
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

export default function PageShell({ active = '', eyebrow, title, accent, subtitle, children, wide = false }) {
  const [buka, setBuka] = useState(false)
  const [tema, setTema] = useTema()
  const shrunk = useScrollShrink()

  return (
    <div className="min-h-screen bg-kopi text-krem">
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 md:top-4 md:px-6">
        <div
          className={`pointer-events-auto mx-auto flex h-14 items-center justify-between rounded-full border border-garis bg-arang/90 shadow-lg backdrop-blur-md transition-all duration-300 ${
            shrunk && !buka ? 'w-fit gap-3 px-4' : 'w-full max-w-6xl px-4 md:px-5'
          }`}
        >
          <a href="#/" className="inline-flex shrink-0 items-center gap-2.5 font-hias text-xl font-semibold whitespace-nowrap md:text-2xl">
            <img src="/logo-bj.png" alt="" width="34" height="34" className="h-8 w-8 shrink-0 md:h-9 md:w-9" />
            <span>{usaha.nama}</span>
          </a>

          {(!shrunk || buka) && (
            <>
              <nav
                aria-label="Menu halaman"
                className="hidden items-center gap-1 rounded-full border border-garis bg-kopi/65 p-1 text-xs whitespace-nowrap md:flex"
              >
                {navItems.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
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
                  className="grid h-10 w-10 place-items-center rounded-full border border-garis text-krem transition-colors hover:border-aksen/60 hover:bg-kopi/60 md:hidden"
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
            id="menu-halaman-hp"
            aria-label="Menu ponsel"
            className="pointer-events-auto mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl border border-garis bg-arang/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setBuka(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  active === label ? 'bg-aksen text-kopi' : 'text-krem/85 hover:bg-kopi/60 hover:text-aksen'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="bj-hero-band px-5 pt-28 pb-16 md:px-[6vw]">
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

      <section className="bj-krem-strip px-5 py-8 md:px-[6vw]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-hias text-xl font-semibold text-kopi">Butuh bantuan cepat?</p>
            <p className="text-kopi/70">Hubungi kami langsung untuk pesanan mendadak atau jumlah khusus.</p>
          </div>
          <a
            href={`https://wa.me/${usaha.whatsapp}?text=${encodeURIComponent(`Halo ${usaha.nama}, saya butuh bantuan terkait pesanan.`)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-merah px-6 text-sm font-medium text-krem transition hover:scale-[1.02] hover:brightness-110"
          >
            Chat WhatsApp
          </a>
        </div>
      </section>

      <footer className="border-t border-garis bg-kopi px-5 py-8 text-sm text-krem/55 md:px-[6vw]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p>© 2026 {usaha.nama} — {usaha.kota}.</p>
          <div className="flex items-center gap-6">
            <a href="#/" className="transition-colors hover:text-aksen">Beranda</a>
            <a href="#/pesan" className="transition-colors hover:text-aksen">Pesan</a>
            <a href="#/cek-pesanan" className="transition-colors hover:text-aksen">Cek Pesanan</a>
            <a href="#/reseller" className="transition-colors hover:text-aksen">Reseller</a>
            <a href="#/admin" className="transition-colors hover:text-aksen">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
