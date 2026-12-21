// Setelah build: tanam HTML halaman ke dist/index.html, buat robots.txt dan sitemap.xml.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from './dist-ssr/entry-server.js'
import { usaha } from './src/data.js'

const file = 'dist/index.html'
writeFileSync(file, readFileSync(file, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`))

const peta = usaha.url ? `\nSitemap: ${usaha.url}/sitemap.xml` : ''
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /${peta}\n`)
if (usaha.url) {
  writeFileSync(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${usaha.url}/</loc></url>\n</urlset>\n`,
  )
}
rmSync('dist-ssr', { recursive: true, force: true })
if (usaha.contoh) console.log('PERHATIAN: usaha.contoh masih true, halaman diberi noindex.')
