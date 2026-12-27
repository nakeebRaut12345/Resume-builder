import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { seoPaths } from './src/config/seoPaths.ts'

function siteOrigin(envUrl: string, hostHeader?: string) {
  if (envUrl) return envUrl.replace(/\/$/, '')
  if (hostHeader) return `http://${hostHeader}`
  return ''
}

function sitemapXml(origin: string) {
  const urls = seoPaths()
    .map((path) => {
      const loc = `${origin}${path === '/' ? '/' : path}`
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function robotsTxt(origin: string) {
  const sitemap = origin ? `${origin}/sitemap.xml` : '/sitemap.xml'
  return `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
}

function seoFilesPlugin(envUrl: string): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      const origin = siteOrigin(envUrl)
      if (!origin) return html
      return html
        .replace(
          '<meta name="author" content="Resume & Biodata Builder" />',
          `<meta name="author" content="Resume & Biodata Builder" />\n    <link rel="canonical" href="${origin}/" />`,
        )
        .replace('content="/"', `content="${origin}/"`)
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const origin = siteOrigin(envUrl, req.headers.host)
        if (req.url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8')
          res.end(sitemapXml(origin))
          return
        }
        if (req.url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.end(robotsTxt(origin))
          return
        }
        next()
      })
    },
    generateBundle() {
      const origin = siteOrigin(envUrl)
      if (origin) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: sitemapXml(origin),
        })
      }
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robotsTxt(origin),
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL ?? ''

  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin(siteUrl)],
  }
})
