// Nach `npm run build`: jede Navigationsseite hat eine eigene HTML-Datei mit passendem Titel und sichtbarem Text
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { NAV, RECHTLICHES } from '../src/data/navigation.js'

const routen = ['/', ...NAV.flatMap((b) => b.children.map((c) => c.path)), ...RECHTLICHES.map((r) => r.path)]
for (const route of routen) {
  const datei = route === '/' ? 'dist/index.html' : `dist${route}.html`
  const html = await readFile(datei, 'utf8')
  const titel = html.match(/<title>([^<]*)<\/title>/g) || []
  assert.equal(titel.length, 1, `${route}: genau ein <title>`)
  assert.match(html, /<link rel="canonical" href="https:\/\/[^"]+"/, `${route}: canonical`)
  assert.match(html, /<meta property="og:image" content="https:\/\/[^"]+"/, `${route}: absolutes og:image`)
  const text = html.split('<div id="root">')[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  assert.ok(text.length > 400, `${route}: sichtbarer Text vorgerendert`)
}
const spa = await readFile('dist/spa.html', 'utf8')
assert.match(spa, /<div id="root"><\/div>/, 'SPA-Hülle bleibt leer')
assert.match(await readFile('dist/sitemap.xml', 'utf8'), /<loc>https:\/\/[^<]+\/ueber-uns\/team<\/loc>/)
console.log(`prerender-dist: ${routen.length} Seiten geprüft`)
