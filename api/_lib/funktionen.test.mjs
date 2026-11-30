// Vercel Hobby erlaubt höchstens 12 Functions pro Deployment; jede .js-Datei direkt unter api/ zählt
import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
const dateien = (await readdir(new URL('..', import.meta.url))).filter((d) => d.endsWith('.js'))
assert.ok(dateien.length <= 12, `zu viele Functions (${dateien.length}): ${dateien.join(', ')}`)
console.log(`funktionen: ${dateien.length} von höchstens 12`)
