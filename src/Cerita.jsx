import { useRef } from 'react'
import { produk, usaha } from './data.js'
import { halus, useGulirHalus } from './gulir.js'
import { rupiah, tombol } from './ui.jsx'

const ADEGAN = 6
const judulBesar = 'text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.95] font-medium'

// Memuat mesin 3D belakangan supaya teks halaman tampil duluan.
function siapkan(el) {
  const kanvas = el.querySelector('canvas')
  const teks = [...el.querySelectorAll('[data-teks]')]
  const petunjuk = el.querySelector('[data-petunjuk]')
  let adegan = null
  let siap = false
  let selesai = false
  import('./adegan3d.js')
    .then((m) => {
      if (selesai) return
      adegan = m.buatAdegan(kanvas)
    })
    .catch(() => (el.dataset.tanpa3d = ''))

  return {
    gambar(p, detik) {
      const s = p * (ADEGAN - 1)
      if (adegan) {
        adegan.gambar(s, detik)
        if (!siap) {
          siap = true
          el.dataset.siap = ''
        }
      }
      petunjuk.style.opacity = 1 - halus(0, 0.3, s)
      teks.forEach((t, i) => {
        const jarak = s - i
        const tampak = 1 - halus(0.3, 0.55, Math.abs(jarak))
        t.style.opacity = tampak
        t.style.visibility = tampak > 0.01 ? 'visible' : 'hidden'
        t.inert = tampak < 0.5
        ;[...t.children].forEach((anak, j) => {
          anak.style.transform = `translate3d(0, ${-jarak * (50 + j * 30)}px, 0)`
          })
      })
    },
    buang() {
      selesai = true
      adegan?.buang()
    },
  }
}

function Teks({ children, className }) {
  return (
    <div data-teks className={`pointer-events-none absolute inset-0 *:pointer-events-auto ${className ?? ''}`}>
      {children}
    </div>
  )
}

// Posisi teks: di HP selalu di bawah, di layar lebar mengapit benda 3D.
const bawah = 'absolute inset-x-5 bottom-20 md:inset-x-auto md:bottom-auto'
const kiri = `${bawah} md:top-1/2 md:left-[6vw] md:-mt-16 md:max-w-sm`
const kanan = `${bawah} md:top-1/2 md:right-[6vw] md:-mt-10 md:max-w-xs`

export default function Cerita() {
  const ref = useRef(null)
  useGulirHalus(ref, siapkan)
  const tipis = produk[0].tebal

  return (
    <section ref={ref} id="cerita" className="group !scroll-mt-0" style={{ height: `${ADEGAN * 130}vh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="latar absolute inset-0" />
        <img
          src="/foto/kulit-bulat-640.webp"
          srcSet="/foto/kulit-bulat-640.webp 640w, /foto/kulit-bulat-1200.webp 1200w"
          sizes="(min-width: 768px) 26rem, 60vw"
          alt="Tumpukan kulit dimsum bulat"
          fetchPriority="high"
          className="pointer-events-none absolute top-[44%] left-1/2 aspect-square w-[min(58vw,18rem)] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-2xl shadow-black/50 transition-opacity duration-1000 group-data-siap:opacity-0 md:landscape:top-1/2 md:landscape:left-[68%] md:landscape:w-[min(36vw,26rem)]"
        />
        <canvas aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 group-data-siap:opacity-100" />

        <Teks className="flex flex-col justify-between px-5 pt-20 pb-20 md:landscape:justify-center md:px-[6vw] md:landscape:pb-10">
          <h1>
            <span className="block font-sans text-sm text-aksen">Kulit dimsum{usaha.kota && ` ${usaha.kota}`}</span>
            <span className="mt-2 block text-[clamp(3.25rem,13vw,4.5rem)] leading-[0.88] font-medium md:landscape:text-[clamp(4rem,min(12vw,24svh),13rem)]">
              {usaha.nama.split(' ')[0]} <span className="emas md:landscape:block">{usaha.nama.split(' ').slice(1).join(' ')}</span>
            </span>
          </h1>
          <div className="md:landscape:mt-8 md:landscape:max-w-sm">
            <p className="text-krem/80 md:text-lg">
              Kulit dimsum buatan rumahan. Tipis, lentur, dan gampang dibentuk, untuk dapurmu atau jualanmu.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#produk" className={`${tombol} bg-merah`}>Lihat ukuran</a>
              <p className="text-sm text-krem/60">
                Mulai <span className="font-hias text-2xl text-krem">{rupiah(Math.min(...produk.map((x) => x.harga)))}</span> per pak
              </p>
            </div>
          </div>
        </Teks>

        <Teks>
          <h2 className={`${bawah} md:top-1/2 md:left-[6vw] md:-mt-12 ${judulBesar} !text-[clamp(2.25rem,4vw,4rem)] max-md:!bottom-44`}>
            Bukan sekadar<br /><span className="emas">kulit.</span>
          </h2>
          <p className={`${kanan} text-krem/80`}>Ini yang menentukan dimsummu rapi atau sobek, kenyal atau keras.</p>
        </Teks>

        <Teks>
          <h2 className={`absolute inset-x-5 top-24 text-center ${judulBesar} !text-[clamp(3.25rem,8vw,8rem)]`}>Setipis <span className="emas">ini.</span></h2>
          <p className="absolute inset-x-5 bottom-20 text-center text-krem/80">
            Tebal {tipis}. Cukup tipis supaya isiannya yang terasa, cukup kuat supaya tidak bocor.
          </p>
        </Teks>

        <Teks>
          <h2 className={`${kiri} ${judulBesar} max-md:!bottom-44`}>Diisi<br /><span className="emas">penuh.</span></h2>
          <p className={`${bawah} text-krem/80 md:top-[68%] md:left-[6vw] md:max-w-xs`}>Satu sendok makan isian di tengah. Kulitnya tetap lentur mengikuti bentuk.</p>
        </Teks>

        <Teks>
          <h2 className={`${bawah} md:top-1/2 md:right-[6vw] md:-mt-20 md:text-right ${judulBesar} max-md:!bottom-44`}>Dilipat<br /><span className="emas">rapi.</span></h2>
          <p className={`${bawah} text-krem/80 md:top-[66%] md:right-[6vw] md:max-w-xs md:text-right`}>Naikkan sisinya, cubit, rapikan. Jadilah siomay.</p>
        </Teks>

        <Teks>
          <h2 className={`${kiri} ${judulBesar} max-md:!bottom-52`}>Dikukus<br /><span className="emas">hangat.</span></h2>
          <div className={`${bawah} md:top-[68%] md:left-[6vw] md:max-w-xs`}>
            <p className="text-krem/80">15–20 menit, lalu siap disajikan.</p>
            <a href="#hitung" className={`${tombol} mt-4 bg-merah`}>Hitung kebutuhanmu</a>
          </div>
        </Teks>

        <p data-petunjuk className="absolute right-20 bottom-7 hidden text-sm text-krem/45 md:block">
          Gulir untuk melihat
        </p>
      </div>
    </section>
  )
}
