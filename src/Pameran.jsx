import { useRef } from 'react'
import { pameran } from './data.js'
import { useGulirHalus } from './gulir.js'
import { Foto } from './ui.jsx'

function siapkan(el) {
  const jalur = el.querySelector('[data-jalur]')
  const kata = el.querySelector('[data-kata]')
  const kartu = [...jalur.children]
  return {
    gambar(p) {
      const posisi = p * (kartu.length - 1)
      const langkah = kartu[1].offsetLeft - kartu[0].offsetLeft
      jalur.style.transform = `translate3d(${-posisi * langkah}px, 0, 0)`
      kata.style.transform = `translate3d(${(0.5 - p) * 70}vw, 0, 0)`
      kartu.forEach((k, i) => {
        const jauh = Math.min(Math.abs(i - posisi), 1)
        k.style.transform = `scale(${1 - jauh * 0.28})`
        k.style.filter = `brightness(${1 - jauh * 0.65})`
        k.querySelector('figcaption').style.opacity = 1 - jauh * 2
      })
    },
  }
}

// Foto bergeser mendatar mengikuti gulir, dengan tulisan besar di belakangnya.
export default function Pameran() {
  const ref = useRef(null)
  useGulirHalus(ref, siapkan)
  return (
    <section ref={ref} id="kreasi" className="!scroll-mt-0 bg-kopi" style={{ height: `${pameran.length * 75}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden portrait:pt-44 landscape:pt-20">
        <h2 className="absolute top-24 inset-x-5 text-center text-4xl leading-none font-semibold md:inset-x-auto md:left-[6vw] md:text-left">
          Satu kulit,<span className="emas block">banyak kreasi</span>
        </h2>
        <p data-kata aria-hidden="true" className="pointer-events-none absolute inset-x-0 text-center text-[19vw] leading-none whitespace-nowrap text-krem/[0.07] font-hias italic">
          jadi apa saja
        </p>
        <div data-jalur className="relative flex gap-6 will-change-transform [--lebar:min(72vw,26rem,48svh)] portrait:[--lebar:min(72vw,26rem,calc((100svh_-_22rem)*0.8))]" style={{ paddingInline: 'calc(50% - var(--lebar) / 2)' }}>
          {pameran.map((g) => (
            <figure key={g.foto} className="w-[var(--lebar)] shrink-0">
              <div className="aspect-[4/5] shadow-2xl shadow-black/50">
                <Foto nama={g.foto} alt={`${g.judul} dengan kulit dimsum`} sizes="26rem" />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="block font-hias text-2xl font-semibold">{g.judul}</span>
                <span className="text-sm text-krem/60">{g.teks}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
