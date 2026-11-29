// Nach dem Build: jede feste Seite als fertige HTML-Datei in dist/ schreiben (Text + Meta-Tags ohne JavaScript).
// Aufruf über `npm run build` (siehe package.json).
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { NAV, RECHTLICHES } from '../src/data/navigation.js'
import { SEITEN_OHNE_NAV, sitemapXml, seiteEinsetzen } from './prerender-lib.mjs'

const DIST = 'dist'
const SITE_URL = 'https://alz5.thesolution.at' // gleich wie SITE_URL in src/components/PageMeta.jsx

const routen = [...new Set(['/', ...NAV.flatMap((b) => [b.path, ...b.children.map((c) => c.path)]), ...RECHTLICHES.map((r) => r.path), ...SEITEN_OHNE_NAV])]

const vorlage = await readFile(join(DIST, 'index.html'), 'utf8')
// Leere Hülle für alle übrigen Adressen (einzelne Neuigkeiten, /admin, 404): dort baut React im Browser neu auf
await writeFile(join(DIST, 'spa.html'), vorlage)

const { render } = await import(join(process.cwd(), 'dist-ssr', 'prerender.js'))
for (const route of routen) {
  const html = seiteEinsetzen(vorlage, await render(route))
  // /eltern/anmeldung → dist/eltern/anmeldung.html; Vercel liefert sie dank cleanUrls unter /eltern/anmeldung aus
  const datei = route === '/' ? join(DIST, 'index.html') : join(DIST, `${route}.html`)
  await mkdir(dirname(datei), { recursive: true })
  await writeFile(datei, html)
}
await writeFile(join(DIST, 'sitemap.xml'), sitemapXml(SITE_URL, routen))
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Vorgerendert: ${routen.length} Seiten, sitemap.xml`)
