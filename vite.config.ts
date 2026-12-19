import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import speakHead from './src/content/speakHead.json'

// Link previewers (chat, email, social) do not run scripts, so also write a copy
// of index.html that carries /speak's own title and share tags. Netlify serves
// speak.html at /speak; the catch-all redirect only applies where no file exists.
function speakSharePage(): Plugin {
  const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const meta = (attr: string, key: string, value: string) => `<meta ${attr}="${key}" content="${esc(value)}" />`
  return {
    name: 'speak-share-page',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('speak.html: index.html not found in the build')
      const source = String(index.source)
      const tags = [
        `<title>${esc(speakHead.title)}</title>`,
        meta('name', 'description', speakHead.description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:url', speakHead.url),
        meta('property', 'og:title', speakHead.title),
        meta('property', 'og:description', speakHead.description),
        meta('property', 'og:image', speakHead.image),
        meta('property', 'og:image:width', '1600'),
        meta('property', 'og:image:height', '1067'),
        meta('property', 'og:image:alt', speakHead.imageAlt),
        meta('name', 'twitter:card', 'summary_large_image'),
        `<link rel="canonical" href="${esc(speakHead.url)}" />`
      ].join('\n    ')
      const html = source.replace(/<title>[\s\S]*?<\/title>/, () => tags)
      if (html === source) throw new Error('speak.html: no <title> to replace in index.html')
      this.emitFile({ type: 'asset', fileName: 'speak.html', source: html })
    }
  }
}

export default defineConfig({
  plugins: [react(), speakSharePage()],
})
