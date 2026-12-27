import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({
  configFile: './vite.config.js',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(App))
  const indexPath = new URL('../dist/index.html', import.meta.url)
  const html = await readFile(indexPath, 'utf8')

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the app mount point in dist/index.html')
  }

  await writeFile(indexPath, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))
} finally {
  await server.close()
}
