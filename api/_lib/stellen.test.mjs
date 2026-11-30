import assert from 'node:assert/strict'
import { pruefeStelle, zuStelle } from './stellen.js'
import { passtZumTyp, istEigenesFoto } from './assets.js'
import { Eingabefehler } from './eingabe.js'

assert.deepEqual(pruefeStelle({ position: ' Lehrer:in Mathematik ', kurz: 'Teilzeit', text: 'Wir suchen …', anhang: '' }),
  { position: 'Lehrer:in Mathematik', kurz: 'Teilzeit', text: 'Wir suchen …', anhang: null })
assert.throws(() => pruefeStelle({ position: 'x', kurz: 'Teilzeit', text: '' }), Eingabefehler)
assert.throws(() => pruefeStelle({ position: 'Lehrer', kurz: '', text: '' }), Eingabefehler)
assert.throws(() => pruefeStelle({ position: 'Lehrer', kurz: 'ab', text: '', anhang: '../x' }), Eingabefehler)

const s = zuStelle({ sys: { id: 's', publishedVersion: 1 }, fields: { position: { 'en-US': 'Zivi' }, beschreibungKurz: { 'en-US': 'k' } } })
assert.equal(s.einfach, true)
assert.equal(s.anhang, null)

assert.equal(passtZumTyp(new TextEncoder().encode('%PDF-1.7'), 'application/pdf'), true)
assert.equal(passtZumTyp(new TextEncoder().encode('<html>'), 'application/pdf'), false)
const a = (fileName, contentType) => ({ sys: {}, fields: { file: { 'en-US': { fileName, contentType } } } })
assert.equal(istEigenesFoto(a('stelle-x.pdf', 'application/pdf'), 'stelle-', 'application/pdf'), true)
assert.equal(istEigenesFoto(a('stelle-x.jpg', 'image/jpeg'), 'stelle-', 'application/pdf'), false)
assert.equal(istEigenesFoto(a('neuigkeit-x.pdf', 'application/pdf'), 'stelle-', 'application/pdf'), false)
console.log('stellen: alle Tests bestanden')
