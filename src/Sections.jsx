import { useState } from 'react'
import { produk, resep, simpan, tanyaJawab, usaha } from './data.js'
import { Foto, Judul, bungkus, linkWa, rupiah, tombol } from './ui.jsx'

const bagian = 'relative py-24 sm:py-32'

export function Produk({ pilih }) {
  return (
    <section id="produk" className={`${bagian} tema-terang`}>
      <div className={bungkus}>
        <Judul teks="Pilih sesuai jenis dimsum yang mau kamu buat.">Pilih ukuran kulitmu</Judul>
        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-3">
          {produk.map((x, i) => (
            <article key={x.id} style={{ '--tunda': `${i * 260}ms` }} className="group flex flex-col">
              <div data-muncul="tirai">
                <div className="aspect-square overflow-hidden shadow-xl shadow-kopi/10">
                  <Foto nama={x.foto} alt={x.nama} sizes="(min-width: 48rem) 22rem, 100vw" className={x.id === 'kotak' ? 'transition-[scale] duration-300 ease-halus group-hover:scale-[1.04]' : 'geser-foto transition-[scale] duration-300 ease-halus group-hover:scale-[1.22]'} />
                </div>
              </div>
              <div data-muncul="naik" className="flex grow flex-col">
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-kopi/15 pb-4">
                <h3 className="text-3xl font-medium">{x.nama}</h3>
                <p className="font-hias text-2xl font-semibold text-perunggu">{rupiah(x.harga)}</p>
              </div>
              <p className="mt-4 text-kopi/75">{x.ket}</p>
              <p className="mt-2 grow text-sm text-kopi/60">{x.isi} lembar per pak, tebal {x.tebal}. Cocok untuk {x.cocok.toLowerCase()}.</p>
              <a href="#hitung" onClick={() => pilih(x.id)} className="mt-5 inline-flex min-h-11 items-center self-start border-b border-kopi/40 text-sm font-medium transition-colors hover:border-perunggu hover:text-perunggu">
                Pesan ukuran ini
              </a>
              </div>
            </article>
          ))}
        </div>
        <div id="lumpia" data-muncul="garis" className="mt-24 grid items-end gap-8 pt-10 md:grid-cols-[1.4fr_auto]">
          <div>
            <p className="text-sm font-medium text-perunggu">Kami juga bikin</p>
            <h3 className="mt-2 text-4xl font-medium sm:text-5xl">Kulit lumpia</h3>
            <p className="mt-4 max-w-xl text-kopi/70">Untuk lumpia, sosis solo, dan jajanan gulung lainnya. Ukuran, isi per pak, dan harganya bisa kamu tanyakan langsung lewat WhatsApp.</p>
          </div>
          <a href={linkWa(`Halo ${usaha.nama}, saya mau tanya ukuran dan harga kulit lumpia.`)} target="_blank" rel="noreferrer" className={`${tombol} bg-merah justify-self-start`}>
            Tanya harga kulit lumpia
          </a>
        </div>
      </div>
    </section>
  )
}

const caraPesan = [
  ['Pilih ukuran', 'Tentukan kulit bulat atau kotak sesuai dimsum yang mau dibuat.'],
  ['Kirim pesan', 'Hitung jumlahnya di kalkulator, lalu kirim lewat WhatsApp. Pesannya sudah terisi otomatis.'],
  ['Terima kulit', 'Kami balas untuk memastikan stok, ongkos kirim, dan cara bayar.'],
]

export function CaraPesan() {
  return (
    <section id="pesan" className={`${bagian} tema-terang`}>
      <div className={bungkus}>
        <Judul>Cara pesan</Judul>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {caraPesan.map(([judul, teks], i) => (
            <li key={judul} data-muncul="garis" style={{ '--tunda': `${i * 350}ms` }} className="pt-6">
              <span className="font-hias text-5xl font-medium text-perunggu italic">{i + 1}</span>
              <h3 className="mt-4 text-3xl font-medium">{judul}</h3>
              <p className="mt-2 text-kopi/70">{teks}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Resep() {
  const [aktif, setAktif] = useState(0)
  return (
    <section id="resep" className={`${bagian} tema-terang`}>
      <div className={bungkus}>
        <Judul teks="Empat resep, tinggal pilih mau masak yang mana.">Coba di dapurmu.</Judul>
        <div role="group" aria-label="Pilih resep" className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {resep.map((r, i) => (
            <button key={r.nama} type="button" aria-pressed={i === aktif} onClick={() => setAktif(i)} className="min-h-12 border border-kopi/20 px-3 py-2 text-sm font-medium transition-colors hover:border-perunggu aria-pressed:border-perunggu aria-pressed:bg-perunggu aria-pressed:text-krem">
              {r.nama}
            </button>
          ))}
        </div>
        {resep.map((r, i) => (
          <article key={r.nama} hidden={i !== aktif} className="resep-masuk mt-10 grid gap-12 [&[hidden]]:hidden lg:grid-cols-[1fr_1.1fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="h-72 overflow-hidden border border-kopi/20 p-2 lg:h-96">
                <div className="h-full overflow-hidden">
                  <Foto nama={r.foto} alt={r.nama} sizes="(min-width: 64rem) 32rem, 100vw" className="geser-foto" />
                </div>
              </div>
              <h3 className="mt-6 text-4xl font-medium">{r.nama}</h3>
              <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-kopi/15 py-4 text-sm">
                {[["Jadi", r.porsi], ["Waktu", r.waktu], ["Pakai", r.kulit]].map(([a, b]) => (
                  <div key={a}>
                    <dt className="text-kopi/55">{a}</dt>
                    <dd className="mt-1 font-medium">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h4 className="font-hias text-2xl font-semibold">Bahan isian</h4>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {r.bahan.map((b) => (
                  <li key={b} className="border-t border-kopi/15 py-3 text-sm text-kopi/80">{b}</li>
                ))}
              </ul>
              <ol className="mt-10">
                {r.langkah.map(([judul, teks], n) => (
                  <li key={judul} className="grid grid-cols-[3.5rem_1fr] border-t border-kopi/15 py-6">
                    <span className="text-sm font-semibold text-perunggu">0{n + 1}</span>
                    <div>
                      <h4 className="font-hias text-2xl font-semibold">{judul}</h4>
                      <p className="mt-2 text-kopi/70">{teks}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Info() {
  return (
    <section id="tanya" className={`${bagian} bg-arang`}>
      <div className={bungkus}>
        <Judul>Biar tetap lentur.</Judul>
        <div className="mt-12 grid border-y border-garis sm:grid-cols-3">
          {simpan.map(([tempat, lama, teks], i) => (
            <div key={tempat} data-muncul="naik" style={{ '--tunda': `${i * 220}ms` }} className="border-garis py-7 sm:px-6 sm:not-first:border-l max-sm:not-first:border-t">
              <h3 className="font-sans text-sm text-aksen">{tempat}</h3>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{lama}</p>
              <p className="mt-2 text-sm text-krem/60">{teks}</p>
            </div>
          ))}
        </div>
        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Judul>Sering ditanyakan.</Judul>
          <div>
            {tanyaJawab.map(([tanya, jawab], i) => (
              <details key={tanya} data-muncul="naik" style={{ '--tunda': `${i * 130}ms` }} className="group border-t border-garis py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg">
                  {tanya}
                  <span aria-hidden="true" className="text-2xl text-aksen transition-transform duration-300 ease-halus group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-krem/60">{jawab}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const kredit = [
  ['daun bawang', 'HungryHuy', 'Finely_chopped_green_onion_on_cutting_board.jpg'],
  ['cabai', 'qoo monster', 'Sliced_red_chillis_in_soy.jpg'],
  ['wortel', 'Sunny Bunny', 'Slices_of_carrot.jpg'],
  ['kulit bulat', '褒忠國中 雲端網', 'Dumpling_wrappers_at_a_culinary_class_in_Baozhong_Junior_High_School_2014-10-31.jpg'],
]

const kisah = [
  ['Berawal dari pasar', 'Idenya muncul dari budhe yang berjualan sosis solo di pasar. Dari situ terlihat peluang: orang selalu mencari kulit yang tipis, lentur, dan mudah dibentuk untuk jajanan mereka.'],
  ['Didukung keluarga', 'Keluarga mendukung penuh. Dorongan itu bertemu dengan keinginan lama untuk punya usaha sendiri, dan jadilah Berkah Jaya.'],
  ['Mesin pertama', 'Usaha ini dirintis dari nol, pelan-pelan, sampai akhirnya bisa membeli mesin pembuat kulit sendiri. Mesinnya dipesan khusus, harganya mahal, dan pengerjaannya memakan sekitar dua bulan.'],
  ['Tetap bertahan', 'Kini tantangannya harga bahan baku yang terus naik. Kualitas kulit tetap dijaga, supaya pelanggan mendapat hasil yang sama setiap kali memesan.'],
]

export function Kisah() {
  return (
    <section id="kisah" className={bagian}>
      <div className={bungkus}>
        <Judul teks="Dari satu ide di pasar sampai dapur produksi di Tengaran.">Kisah Berkah Jaya</Judul>
        <ol className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {kisah.map(([judul, isi], i) => (
            <li key={judul} data-muncul="garis" style={{ '--tunda': `${i * 220}ms` }} className="pt-6">
              <p className="font-hias text-lg text-aksen">0{i + 1}</p>
              <h3 className="mt-2 text-2xl font-medium">{judul}</h3>
              <p className="mt-3 max-w-md text-krem/60">{isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const formatWa = (no) => `+${no.replace(/^(62)(\d{3})(\d{4})(\d+)$/, '$1 $2-$3-$4')}`

const kolomFooter = [
  ['Jelajahi', [['Cerita', '#cerita'], ['Kreasi', '#kreasi'], ['Kalkulator', '#hitung'], ['Kisah', '#kisah'], ['Resep', '#resep']]],
  ['Produk', [...produk.map((x) => [x.nama, '#produk']), ['Kulit lumpia', '#lumpia']]],
]

export function Penutup() {
  const linkFooter = 'inline-flex min-h-9 items-center text-sm text-krem/70 transition-colors duration-200 ease-halus hover:text-aksen'
  const waPesan = linkWa(`Halo ${usaha.nama}, saya mau pesan kulit dimsum.`)
  return (
    <footer id="kontak" className="relative overflow-hidden border-t border-garis bg-kopi bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgb(217_165_102_/_0.09),transparent_70%)] pt-20 sm:pt-24">
      <div className={bungkus}>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3.5">
              <img src="/logo-bj.png" alt={`Logo ${usaha.nama}`} width="56" height="56" className="h-14 w-14 shrink-0 drop-shadow-[0_8px_18px_rgb(0_0_0/0.45)]" />
              <div>
                <p className="font-hias text-xl font-semibold leading-tight text-krem">{usaha.nama}</p>
                <p className="text-xs text-aksen">Pesan langsung</p>
              </div>
            </div>
            <h2 className="mt-6 text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.92] font-medium">
              Siap bikin <span className="emas block text-aksen">dimsum?</span>
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={waPesan} target="_blank" rel="noreferrer" className={`${tombol} bg-merah`}>
                Pesan lewat WhatsApp
              </a>
              <a href={usaha.peta} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center border-b border-krem/35 text-sm text-krem/80 transition-colors hover:border-aksen hover:text-aksen">
                Buka di Google Maps
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {kolomFooter.map(([judul, daftar]) => (
              <div key={judul}>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-aksen uppercase">{judul}</h3>
                <ul className="mt-2 space-y-1">
                  {daftar.map(([label, href]) => (
                    <li key={label}><a href={href} className={linkFooter}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-semibold tracking-wider text-aksen uppercase">Kontak</h3>
              <ul className="mt-2 space-y-1">
                <li><a href={waPesan} target="_blank" rel="noreferrer" className={linkFooter}>{formatWa(usaha.whatsapp)}</a></li>
                <li><a href={usaha.peta} target="_blank" rel="noreferrer" className={linkFooter}>Lihat lokasi</a></li>
                <li><a href="#/admin" className={linkFooter}>Admin</a></li>
                {usaha.jam && <li className="inline-flex min-h-9 items-center text-sm text-krem/70">{usaha.jam}</li>}
              </ul>
              <address className="mt-4 text-xs leading-relaxed text-krem/55 not-italic">
                {usaha.alamat}{usaha.kota && `, ${usaha.kota}`}
              </address>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-garis pt-6 pr-20">
          <p className="text-sm text-krem/65">© 2026 {usaha.nama}.</p>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-krem/45">
            Foto irisan dan kulit:{' '}
            {kredit.map(([nama, oleh, berkas], i) => (
              <span key={nama}>{i > 0 && ', '}<a className="underline hover:text-krem/70" href={`https://commons.wikimedia.org/wiki/File:${berkas}`} target="_blank" rel="noreferrer">{nama} oleh {oleh}</a></span>
            ))}
            {' '}(<a className="underline hover:text-krem/70" href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>).
            {' '}Foto <a className="underline hover:text-krem/70" href="https://commons.wikimedia.org/wiki/File:Wonton_wrapper.jpg" target="_blank" rel="noreferrer">kulit kotak oleh Susan Slater</a> (dipotong dan diubah warnanya, juga dipakai sebagai tekstur kulit 3D,{' '}
            <a className="underline hover:text-krem/70" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>).
            {usaha.contoh && ' Nama, harga, ukuran, alamat, dan jam buka masih data contoh.'}
          </p>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none mt-8 -mb-[0.14em] select-none px-4 text-center font-hias text-[clamp(3.6rem,16vw,14rem)] leading-[0.82] font-medium tracking-tight whitespace-nowrap text-krem/[0.045] italic">
        {usaha.nama}
      </p>
    </footer>
  )
}
