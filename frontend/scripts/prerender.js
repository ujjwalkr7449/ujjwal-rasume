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
    description: project.description,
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
    <meta name="description" content="${escapeHtml(project.description)}" />
    <meta name="author" content="Ujjwal Kumar" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ujjwal Kumar" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(project.description)}" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${structuredData}</script>
    ${assets}
  </head>
  <body><div id="root">${markup}</div></body>
</html>`
}

function aboutDocument(markup, assets) {
  const url = `${siteUrl}/about/`
  const description = 'Learn about Ujjwal Kumar, an AI Engineer and Full Stack Developer in Bhopal, including his work, B.Tech CSE education at SISTEC, and projects.'
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Ujjwal Kumar',
      url: `${siteUrl}/`,
      image: `${siteUrl}/ujjwal.png`,
      jobTitle: 'AI Engineer and Full Stack Developer',
      sameAs: ['https://www.linkedin.com/in/ujjwalllkumar/', 'https://github.com/ujjwalkr7449'],
    },
  }).replace(/</g, '\\u003c')
  return `<!doctype html>
<html lang="en"><head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <title>About Ujjwal Kumar | AI Engineer &amp; Full Stack Developer</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="profile" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="About Ujjwal Kumar" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${siteUrl}/ujjwal.png" />
    <meta property="og:image:alt" content="Portrait of Ujjwal Kumar" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${structuredData}</script>
    ${assets}
</head><body><div id="root">${markup}</div></body></html>`
}

const server = await createServer({
  configFile: './vite.config.js',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App, AboutPage, ProjectPage } = await server.ssrLoadModule('/src/App.jsx')
  const indexPath = join(dist, 'index.html')
  const html = await readFile(indexPath, 'utf8')
  if (!html.includes('<div id="root"></div>')) throw new Error('Could not find the app mount point in dist/index.html')

  const assets = (html.match(/<script\b[^>]*\bsrc="\/assets\/[^"<>]+"[^>]*><\/script>|<link\b[^>]*\bhref="\/assets\/[^"<>]+"[^>]*>/g) || []).join('\n    ')
  if (!assets.includes('type="module"')) throw new Error('Could not find the built application script')
  await writeFile(indexPath, html.replace('<div id="root"></div>', `<div id="root">${renderToString(createElement(App))}</div>`))

  await mkdir(join(dist, 'about'), { recursive: true })
  await writeFile(join(dist, 'about', 'index.html'), aboutDocument(renderToString(createElement(AboutPage)), assets))

  for (const project of projects) {
    const directory = join(dist, 'projects', project.slug)
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), projectDocument(project, renderToString(createElement(ProjectPage, { project })), assets))
  }

  const urls = [`${siteUrl}/`, `${siteUrl}/about/`, ...projects.map((project) => `${siteUrl}${projectPath(project)}`)]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
  await writeFile(join(dist, 'sitemap.xml'), sitemap)
} finally {
  await server.close()
}
