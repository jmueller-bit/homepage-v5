import assert from 'node:assert/strict'
import { beschreibe } from './protokoll.js'

const b = (x) => beschreibe({ query: {}, daten: {}, antwort: {}, ...x })
assert.deepEqual(b({ method: 'POST', pfad: '/api/neuigkeiten', daten: { titel: 'Herbstfest', veroeffentlichen: true }, antwort: { id: 'n1' } }),
  { aktion: 'Beitrag veröffentlicht: Herbstfest', eintrag: 'n1' })
assert.equal(b({ method: 'PUT', pfad: '/api/neuigkeiten', daten: { id: 'n1', titel: 'X', veroeffentlichen: false } }).aktion, 'Beitrag als Entwurf gespeichert: X')
assert.equal(b({ method: 'DELETE', pfad: '/api/neuigkeiten', daten: { id: 'n1' } }).aktion, 'Beitrag entfernt')
assert.deepEqual(b({ method: 'POST', pfad: '/api/foto', query: { album: 'a1' } }), { aktion: 'Foto hochgeladen', eintrag: 'a1' })
assert.equal(b({ method: 'PUT', pfad: '/api/foto', daten: { album: 'a1', reihenfolge: ['x'] } }).aktion, 'Fotos im Album umsortiert')
assert.equal(b({ method: 'PUT', pfad: '/api/foto', daten: { album: 'a1', foto: 'f', beschreibung: 'y' } }).aktion, 'Bildbeschreibung geändert')
assert.equal(b({ method: 'PUT', pfad: '/api/alben', daten: { reihenfolge: ['a'] } }).aktion, 'Alben in der Galerie umsortiert')
assert.equal(b({ method: 'POST', pfad: '/api/zugaenge', daten: { name: 'Eva', email: 'e@x.at' } }).aktion, 'Zugang freigegeben: Eva')
assert.equal(b({ method: 'POST', pfad: '/api/stellen', daten: { position: 'Mathe' } }).aktion, 'Stellenanzeige angelegt: Mathe')
assert.equal(b({ method: 'POST', pfad: '/api/datei' }), null, 'Entwurf-Uploads nicht')
assert.equal(b({ method: 'POST', pfad: '/api/auth' }), null)
assert.equal(b({ method: 'GET', pfad: '/api/termine' }), null)
assert.ok(b({ method: 'POST', pfad: '/api/termine', daten: { titel: 'x'.repeat(400) } }).aktion.length <= 250)
console.log('protokoll: alle Tests bestanden')
