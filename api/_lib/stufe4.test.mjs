import assert from 'node:assert/strict'
import { pruefeTermin, zuTermin } from './termine.js'
import { pruefePerson, zuPerson } from './team.js'
import { pruefeZugang } from './zugaenge.js'
import { istEigenesFoto } from './assets.js'
import { Eingabefehler } from './eingabe.js'

// Termine
assert.deepEqual(pruefeTermin({ titel: ' Info-Abend ', datum: '2027-01-12', uhrzeit: '', ort: 'Online' }),
  { titel: 'Info-Abend', datum: '2027-01-12', uhrzeit: '', ort: 'Online' })
assert.throws(() => pruefeTermin({ titel: 'Info', datum: '12.1.2027' }), Eingabefehler)
assert.throws(() => pruefeTermin({ titel: 'I', datum: '2027-01-12' }), Eingabefehler)
assert.throws(() => pruefeTermin({ titel: 'Info', datum: '2027-01-12', ort: 'x'.repeat(81) }), Eingabefehler)
assert.deepEqual(zuTermin({ sys: { id: 't', publishedVersion: 2 }, fields: { titel: { 'en-US': 'A' }, datum: { 'en-US': '2027-01-12T00:00' } } }),
  { id: 't', veroeffentlicht: true, titel: 'A', datum: '2027-01-12', uhrzeit: '', ort: '' })

// Team
assert.deepEqual(pruefePerson({ name: 'Anna Fuchs', funktion: 'Lehrerin', beschreibung: '', foto: null, reihenfolge: '3' }),
  { name: 'Anna Fuchs', funktion: 'Lehrerin', beschreibung: '', foto: null, reihenfolge: 3 })
assert.equal(pruefePerson({ name: 'Anna', funktion: 'Lehrerin', reihenfolge: '' }).reihenfolge, null)
assert.throws(() => pruefePerson({ name: 'Anna', funktion: 'Lehrerin', reihenfolge: '1.5' }), Eingabefehler)
assert.throws(() => pruefePerson({ name: 'Anna', funktion: 'Lehrerin', foto: '../x' }), Eingabefehler)
assert.throws(() => pruefePerson({ name: 'Anna', funktion: '' }), Eingabefehler)
const fett = { nodeType: 'document', content: [{ nodeType: 'paragraph', content: [{ nodeType: 'text', value: 'x', marks: [{ type: 'italic' }] }] }] }
const p = zuPerson({ sys: { id: 'p' }, fields: { name: { 'en-US': 'A' }, funktion: { 'en-US': 'B' }, beschreibung: { 'en-US': fett } } })
assert.equal(p.einfach, false, 'formatierte Beschreibung bleibt geschützt')
assert.equal(p.foto, null)

// Zugänge
assert.deepEqual(pruefeZugang({ name: 'Anna Fuchs', email: ' A.Fuchs@Astrid-Lindgren-Zentrum.at ' }), { name: 'Anna Fuchs', email: 'a.fuchs@astrid-lindgren-zentrum.at' })
assert.throws(() => pruefeZugang({ name: 'Anna', email: 'kein-at' }), Eingabefehler)

// Team-Fotos nur mit Team-Präfix
const a = (fileName) => ({ sys: {}, fields: { file: { 'en-US': { fileName, contentType: 'image/jpeg' } } } })
assert.equal(istEigenesFoto(a('team-anna.jpg'), 'team-'), true)
assert.equal(istEigenesFoto(a('neuigkeit-x.jpg'), 'team-'), false)
console.log('stufe4: alle Tests bestanden')
