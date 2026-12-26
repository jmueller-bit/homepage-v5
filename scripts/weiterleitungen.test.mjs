import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { DOWNLOADS } from '../src/data/inhalte.js'
import { NAV, RECHTLICHES } from '../src/data/navigation.js'

// Alte WordPress-Adressen (vercel.json): Ziel muss es geben, und keine neue Seite darf umgeleitet werden
const { redirects } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
const seiten = new Set([...NAV.flatMap((s) => [s, ...s.children]), ...RECHTLICHES].map((s) => s.path))
const quellen = redirects.map((r) => r.source.replace('(/?)', ''))

assert.equal(new Set(quellen).size, quellen.length, 'Quelle doppelt')
const datei = (pfad) => pfad.endsWith('.pdf') && existsSync(new URL(`../public${pfad}`, import.meta.url))
for (const r of redirects) assert.ok(seiten.has(r.destination) || datei(r.destination), `Ziel fehlt: ${r.destination}`)
for (const q of quellen) assert.ok(!seiten.has(q), `neue Seite würde umgeleitet: ${q}`)
for (const d of Object.values(DOWNLOADS)) assert.ok(datei(d.href), `PDF fehlt in public/: ${d.href}`)
console.log('weiterleitungen: ok')
