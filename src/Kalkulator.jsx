import { useRef, useState } from 'react'
import { produk, usaha } from './data.js'
import { Judul, bungkus, linkWa, rupiah, tombol } from './ui.jsx'

const CADANGAN = 0.05
const PER_PORSI = 4
const isian = 'mt-2 w-full min-w-0 border border-garis bg-transparent px-4 text-base text-krem transition-[border-color,background-color] duration-200 ease-halus'

export default function Kalkulator({ pilihan, setPilihan }) {
  const [jumlah, setJumlah] = useState(200)
  const [jual, setJual] = useState('10000')
  const [bahan, setBahan] = useState('900')
  const [nama, setNama] = useState('')
  const [alamat, setAlamat] = useState('')
  const [dicoba, setDicoba] = useState(false)
  const namaRef = useRef(null)
  const alamatRef = useRef(null)

  const item = produk.find((x) => x.id === pilihan)
  const n = Math.max(0, Math.floor(Number(jumlah) || 0))
  const pak = n ? Math.ceil((n * (1 + CADANGAN)) / item.isi) : 0
  const total = pak * item.harga
  const porsi = Math.floor(n / PER_PORSI)
  const omzet = porsi * (Number(jual) || 0)
  const modal = total + n * (Number(bahan) || 0)

  const namaBersih = nama.trim()
  const alamatBersih = alamat.trim()
  const lengkap = Boolean(namaBersih && alamatBersih)
  const bisaPesan = pak > 0 && lengkap

  const pesan = [
    `Halo ${usaha.nama}, saya ${namaBersih}. Mau pesan:`,
    `- ${item.nama} (isi ${item.isi}) x ${pak} pak`,
    `Total: ${rupiah(total)}`,
    `Alamat: ${alamatBersih}`,
  ].join('\n')

  const cekPesan = (e) => {
    if (bisaPesan) return
    e.preventDefault()
    if (!pak) return
    setDicoba(true)
    if (!namaBersih) namaRef.current?.focus()
    else if (!alamatBersih) alamatRef.current?.focus()
  }

  return (
    <section id="hitung" className="bg-arang py-24 sm:py-32">
      <div className={bungkus}>
        <Judul teks="Isi jumlahnya, kami hitungkan kulit yang kamu perlukan.">Mau bikin berapa dimsum?</Judul>

        <div data-muncul="naik" className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="border-t border-garis pt-8">
            <fieldset>
              <legend className="font-bold">Ukuran kulit</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {produk.map((x) => (
                  <label key={x.id} className="cursor-pointer border border-garis p-3 text-sm font-semibold transition-[border-color,background-color] duration-200 ease-halus has-checked:border-aksen has-checked:bg-aksen/10 has-focus-visible:outline-2 has-focus-visible:outline-aksen">
                    <input type="radio" name="ukuran" value={x.id} checked={pilihan === x.id} onChange={() => setPilihan(x.id)} className="sr-only" />
                    {x.nama}
                    <span className="block font-normal text-krem/60">isi {x.isi}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-7 block font-bold">
              Jumlah dimsum
              <input type="number" inputMode="numeric" min="0" value={jumlah} onChange={(e) => setJumlah(e.target.value)} className={`${isian} h-16 text-3xl font-semibold`} />
            </label>
            <input type="range" min="0" max="1000" step="10" value={n} onChange={(e) => setJumlah(Number(e.target.value))} aria-label="Geser jumlah dimsum" className="mt-4 w-full accent-aksen" />
            <div className="mt-2 flex flex-wrap gap-2">
              {[50, 100, 200, 500].map((v) => (
                <button key={v} type="button" onClick={() => setJumlah(v)} className="min-h-11 border border-garis px-5 text-sm font-bold transition-[border-color,background-color,transform] duration-200 ease-halus hover:border-aksen active:scale-[0.97]">{v}</button>
              ))}
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="block font-bold">
                Nama <span className="text-aksen">*</span>
                <input
                  ref={namaRef}
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  autoComplete="name"
                  aria-invalid={dicoba && !namaBersih}
                  aria-describedby={dicoba && !namaBersih ? 'galat-nama' : undefined}
                  className={`${isian} h-12 ${dicoba && !namaBersih ? 'border-aksen' : ''}`}
                />
                {dicoba && !namaBersih && <span id="galat-nama" className="mt-1 block text-xs font-normal text-aksen">Nama wajib diisi.</span>}
              </label>
              <label className="block font-bold">
                Alamat kirim <span className="text-aksen">*</span>
                <input
                  ref={alamatRef}
                  required
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                  autoComplete="street-address"
                  aria-invalid={dicoba && !alamatBersih}
                  aria-describedby={dicoba && !alamatBersih ? 'galat-alamat' : undefined}
                  className={`${isian} h-12 ${dicoba && !alamatBersih ? 'border-aksen' : ''}`}
                />
                {dicoba && !alamatBersih && <span id="galat-alamat" className="mt-1 block text-xs font-normal text-aksen">Alamat kirim wajib diisi.</span>}
              </label>
            </div>
          </div>

          <div className="flex flex-col bg-kopi p-6 sm:p-8">
            <div aria-live="polite">
              <p className="text-krem/60">Kamu butuh</p>
              <p key={pak} className="angka font-hias text-8xl font-medium text-aksen sm:text-8xl">{pak} <span className="text-3xl">pak</span></p>
              <p className="mt-2 border-t border-dashed border-garis pt-4 text-lg">
                Total <strong>{rupiah(total)}</strong>
              </p>
              <p className="text-sm text-krem/60">{pak * item.isi} lembar, sudah termasuk cadangan 5%.</p>
            </div>
            <a
              href={bisaPesan ? linkWa(pesan) : undefined}
              target={bisaPesan ? '_blank' : undefined}
              rel={bisaPesan ? 'noreferrer' : undefined}
              role={bisaPesan ? undefined : 'button'}
              tabIndex={pak ? 0 : undefined}
              aria-disabled={!bisaPesan}
              onClick={cekPesan}
              onKeyDown={(e) => {
                if (!bisaPesan && (e.key === 'Enter' || e.key === ' ')) cekPesan(e)
              }}
              className={`${tombol} mt-6 bg-merah ${!pak ? 'pointer-events-none opacity-40' : bisaPesan ? '' : 'cursor-pointer opacity-75'}`}
            >
              Pesan lewat WhatsApp
            </a>
            {pak > 0 && !lengkap && (
              <p role={dicoba ? 'alert' : undefined} className={`mt-2 text-xs ${dicoba ? 'text-aksen' : 'text-krem/60'}`}>
                Isi nama dan alamat kirim dulu untuk memesan.
              </p>
            )}

            <details className="mt-6 border-t border-garis pt-5">
              <summary className="cursor-pointer font-bold">Mau dijual lagi? Hitung untungnya</summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col justify-between text-sm font-semibold">Harga jual per porsi ({PER_PORSI} pcs)<input type="number" min="0" step="500" value={jual} onChange={(e) => setJual(e.target.value)} className={`${isian} h-12`} /></label>
                <label className="flex flex-col justify-between text-sm font-semibold">Biaya isian per dimsum<input type="number" min="0" step="100" value={bahan} onChange={(e) => setBahan(e.target.value)} className={`${isian} h-12`} /></label>
              </div>
              <dl className="mt-4 space-y-1">
                {[['Modal', modal], [`Omzet (${porsi} porsi)`, omzet], ['Perkiraan untung', omzet - modal]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-krem/60">{k}</dt>
                    <dd className="font-bold">{v < 0 ? '−' : ''}{rupiah(Math.abs(v))}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-krem/50">Belum termasuk gas, saus, kemasan, dan tenaga.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
