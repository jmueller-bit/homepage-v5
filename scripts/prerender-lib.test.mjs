import assert from 'node:assert/strict'
import { seiteEinsetzen, sitemapXml } from './prerender-lib.mjs'

const vorlage = '<html><head><meta charset="UTF-8" /><title>Alt</title>\n</head><body><div id="root"></div></body></html>'
const html = seiteEinsetzen(vorlage, '<title>Team – ALZ</title><meta name="description" content="x"/><link rel="canonical" href="https://a.at/t"/><div class="app"><h1>Team</h1></div>')
assert.match(html, /<head><meta charset="UTF-8" \/><title>Team – ALZ<\/title><meta name="description" content="x"\/><link rel="canonical"[^>]*><\/head>/)
assert.doesNotMatch(html, /<title>Alt<\/title>/, 'alter Titel entfernt')
assert.match(html, /<div id="root"><div class="app"><h1>Team<\/h1><\/div><\/div>/)
assert.equal(seiteEinsetzen(vorlage, '<div>ohne Kopf</div>').includes('<title>Alt</title>'), true, 'ohne eigenen Titel bleibt die Vorgabe')

const xml = sitemapXml('https://a.at', ['/', '/team'])
assert.match(xml, /<loc>https:\/\/a.at\/<\/loc>/)
assert.match(xml, /<loc>https:\/\/a.at\/team<\/loc>/)
console.log('prerender-lib: alle Tests bestanden')
