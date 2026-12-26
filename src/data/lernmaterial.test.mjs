import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { KURSE } from './lernmaterial.js'

// Jede verlinkte Datei muss in docs/ liegen, sonst wäre der Link in /admin/lernmaterial tot
for (const k of KURSE) {
  const dateien = [k.komplett, k.liste, ...k.einheiten.flatMap((e) => [e.lehrerblatt, e.bildkarten, e.programm])].filter(Boolean)
  for (const d of dateien) assert.ok(existsSync(new URL(`../../docs/${k.ordner}/${d}`, import.meta.url)), `fehlt: docs/${k.ordner}/${d}`)
}
console.log('lernmaterial: ok')
