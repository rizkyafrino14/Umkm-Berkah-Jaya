import { Fragment } from 'react'
import { usaha } from './data.js'

export const rupiah = (n) => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')

export const linkWa = (pesan) => `https://wa.me/${usaha.whatsapp}?text=${encodeURIComponent(pesan)}`

export function Foto({ nama, alt, sizes, className = '' }) {
  const direct = /^(https?:\/\/|\/)/i.test(nama || '')
  const base = direct ? nama : `/foto/${nama}`
  return (
    <img
      src={direct ? base : `${base}-1200.webp`}
      srcSet={direct ? undefined : `${base}-640.webp 640w, ${base}-1200.webp 1200w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

// Memecah judul per kata supaya tiap kata bisa naik bergantian.
export function Kata({ teks }) {
  return teks.split(' ').map((k, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="kata">
        <span style={{ '--i': i }}>{k}</span>
      </span>
    </Fragment>
  ))
}

export function Judul({ children, teks }) {
  return (
    <div className="max-w-2xl">
      <h2 data-muncul="kata" className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.02] font-medium text-balance"><Kata teks={children} /></h2>
      {teks && <p data-muncul="naik" style={{ '--tunda': '350ms' }} className="mt-3 text-pretty opacity-65">{teks}</p>}
    </div>
  )
}

export const bungkus = 'mx-auto w-full max-w-6xl px-5 sm:px-8'
export const tombol = 'inline-flex min-h-11 items-center justify-center px-6 text-sm font-semibold text-krem transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]'
