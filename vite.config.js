import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { kepala } from './seo.js'

const seo = { name: 'seo', transformIndexHtml: (html) => html.replace('<!--seo-->', () => kepala()) }

export default defineConfig({ plugins: [react(), tailwindcss(), seo] })
