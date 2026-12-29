import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { projects, projectPath } from '../src/projects.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const siteUrl = 'https://ujjwalkumar.engineer'
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

function projectDocument(project, markup, assets) {
  const url = `${siteUrl}${projectPath(project)}`
  const title = `${project.title} | Ujjwal Kumar`
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.solution,
    url,
    codeRepository: project.github,
    keywords: project.stack.join(', '),
    author: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Ujjwal Kumar' },
  }).replace(/</g, '\\u003c')

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(project.solution)}" />
    <meta name="author" content="Ujjwal Kumar" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ujjwal Kumar" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(project.solution)}" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${structuredData}</script>
    ${assets}
  </head>
  <body><div id="root">${markup}</div></body>
</html>`
}

const server = await createServer({
  configFile: './vite.config.js',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App, ProjectPage } = await server.ssrLoadModule('/src/App.jsx')
  const indexPath = join(dist, 'index.html')
  const html = await readFile(indexPath, 'utf8')
  if (!html.includes('<div id="root"></div>')) throw new Error('Could not find the app mount point in dist/index.html')

  const assets = (html.match(/<script\b[^>]*\bsrc="\/assets\/[^"<>]+"[^>]*><\/script>|<link\b[^>]*\bhref="\/assets\/[^"<>]+"[^>]*>/g) || []).join('\n    ')
  if (!assets.includes('type="module"')) throw new Error('Could not find the built application script')
  await writeFile(indexPath, html.replace('<div id="root"></div>', `<div id="root">${renderToString(createElement(App))}</div>`))

  for (const project of projects) {
    const directory = join(dist, 'projects', project.slug)
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), projectDocument(project, renderToString(createElement(ProjectPage, { project })), assets))
  }

  const urls = [`${siteUrl}/`, ...projects.map((project) => `${siteUrl}${projectPath(project)}`)]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
  await writeFile(join(dist, 'sitemap.xml'), sitemap)
} finally {
  await server.close()
}
