// Menyusun tag SEO dari data usaha.
import { produk, tanyaJawab, usaha } from './src/data.js'

const aman = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

export const judul = `Kulit Dimsum & Lumpia${usaha.kota && ` ${usaha.kota}`} Tipis & Lentur | ${usaha.nama}`
export const deskripsi = `Jual kulit dimsum dan kulit lumpia${usaha.kota && ` di ${usaha.kota}`} buatan rumahan, tipis dan lentur. Lihat ukuran dan harga, hitung kebutuhan, pesan lewat WhatsApp.`

export function kepala() {
  const tag = [
    `<title>${aman(judul)}</title>`,
    `<meta name="description" content="${aman(deskripsi)}">`,
    `<meta name="robots" content="${usaha.contoh ? 'noindex, nofollow' : 'index, follow'}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="id_ID">`,
    `<meta property="og:title" content="${aman(judul)}">`,
    `<meta property="og:description" content="${aman(deskripsi)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ]
  if (usaha.url) {
    tag.push(
      `<link rel="canonical" href="${aman(usaha.url)}/">`,
      `<meta property="og:url" content="${aman(usaha.url)}/">`,
      `<meta property="og:image" content="${aman(usaha.url)}/og.jpg">`,
    )
  }
  if (usaha.verifikasiGoogle) tag.push(`<meta name="google-site-verification" content="${aman(usaha.verifikasiGoogle)}">`)

  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tanyaJawab.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
  // Data usaha dan harga hanya dikirim ke Google kalau sudah asli.
  if (!usaha.contoh) {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: usaha.nama,
      description: deskripsi,
      ...(usaha.url && { url: usaha.url, image: `${usaha.url}/og.jpg` }),
      ...(usaha.whatsapp && { telephone: `+${usaha.whatsapp}` }),
      address: { '@type': 'PostalAddress', streetAddress: usaha.alamat, addressLocality: usaha.kota, addressCountry: 'ID' },
      makesOffer: produk.map((x) => ({
        '@type': 'Offer',
        price: x.harga,
        priceCurrency: 'IDR',
        itemOffered: { '@type': 'Product', name: x.nama },
      })),
    })
  }
  tag.push(...data.map((d) => `<script type="application/ld+json">${json(d)}</script>`))
  return tag.join('\n    ')
}
