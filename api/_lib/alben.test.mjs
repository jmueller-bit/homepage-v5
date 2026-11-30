import assert from 'node:assert/strict'
import { istId, pruefeTitel, pruefeBeschreibung, mitFoto, ohneFoto, zuAlbum, Eingabefehler } from './alben.js'

assert.equal(istId('5gLT5ktppKVgjKL91lAcvd'), true)
assert.equal(istId('../assets'), false)
assert.equal(istId(''), false)
assert.equal(istId(42), false)

assert.equal(pruefeTitel('  Herbstwanderung '), 'Herbstwanderung')
assert.throws(() => pruefeTitel('x'), Eingabefehler)
assert.throws(() => pruefeTitel('x'.repeat(121)), Eingabefehler)
assert.throws(() => pruefeTitel(undefined), Eingabefehler)
assert.equal(pruefeBeschreibung(undefined), '')
assert.throws(() => pruefeBeschreibung('x'.repeat(301)), Eingabefehler)

const l = (id) => ({ sys: { type: 'Link', linkType: 'Asset', id } })
assert.deepEqual(mitFoto([l('a')], 'b'), [l('a'), l('b')])
assert.deepEqual(mitFoto([l('a')], 'a'), [l('a')], 'kein doppelter Link')
assert.deepEqual(mitFoto(undefined, 'a'), [l('a')])
assert.deepEqual(ohneFoto([l('a'), l('b')], 'a'), [l('b')])

const asset = (id, url, d) => ({ sys: { id }, fields: { file: { 'en-US': url && { url } }, description: { 'en-US': d } } })
const album = zuAlbum(
  { sys: { id: 'x', publishedVersion: 3 }, fields: { titel: { 'en-US': 'Sport' }, bild: { 'en-US': [l('a'), l('fehlt'), l('ohneUrl')] } } },
  new Map([['a', asset('a', '//images.ctfassets.net/a.jpg', 'Kinder')], ['ohneUrl', asset('ohneUrl', null, '')]])
)
assert.deepEqual(album, { id: 'x', titel: 'Sport', veroeffentlicht: true, fotos: [{ id: 'a', url: 'https://images.ctfassets.net/a.jpg', beschreibung: 'Kinder' }] })
assert.equal(zuAlbum({ sys: { id: 'y' }, fields: {} }, new Map()).veroeffentlicht, false)
const { passtZumTyp } = await import('./assets.js')
assert.equal(passtZumTyp(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0]), 'image/jpeg'), true)
assert.equal(passtZumTyp(new TextEncoder().encode('<html>'), 'image/jpeg'), false, 'HTML als JPEG abgelehnt')
assert.equal(passtZumTyp(new TextEncoder().encode('RIFF1234WEBPVP8 '), 'image/webp'), true)
assert.equal(passtZumTyp(Uint8Array.from([0xff, 0xd8, 0xff]), 'image/gif'), false)
const { ordneLinks, pruefeAlbenReihenfolge } = await import('./alben.js')
const drei = [l('a'), l('b'), l('c')]
assert.deepEqual(ordneLinks(drei, ['c', 'a', 'b']).map((x) => x.sys.id), ['c', 'a', 'b'])
assert.deepEqual(ordneLinks(drei, ['b']).map((x) => x.sys.id), ['b', 'a', 'c'], 'nicht genannte bleiben erhalten')
assert.throws(() => ordneLinks(drei, ['a', 'a']), Eingabefehler, 'doppelt')
assert.throws(() => ordneLinks(drei, ['x']), Eingabefehler, 'fremdes Foto')
assert.throws(() => ordneLinks(drei, []), Eingabefehler)
assert.throws(() => ordneLinks(drei, 'a'), Eingabefehler)
assert.deepEqual(pruefeAlbenReihenfolge(['x', 'y']), ['x', 'y'])
assert.throws(() => pruefeAlbenReihenfolge(['x', 'x']), Eingabefehler)
assert.throws(() => pruefeAlbenReihenfolge(['../x']), Eingabefehler)
console.log('alben: alle Tests bestanden')
