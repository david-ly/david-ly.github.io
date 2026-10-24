import {defineConfig} from 'astro/config'
import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  integrations: [sitemap(), react()]
, prefetch: true
, site: 'https://davidmacly.dev'
, vite: {plugins: [tailwindcss()]}
})
