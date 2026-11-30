import assert from 'node:assert/strict'
import { zuRichText, vonRichText, pruefeBeitrag, zuBeitrag } from './neuigkeiten.js'
import { Eingabefehler } from './eingabe.js'

const doc = zuRichText('Erster Absatz.\n\n  Zweiter Absatz \nDritter', ['foto1', 'foto2'])
assert.deepEqual(doc.content.map((n) => n.nodeType), ['paragraph', 'paragraph', 'paragraph', 'embedded-asset-block', 'embedded-asset-block'])
assert.equal(doc.content[1].content[0].value, 'Zweiter Absatz')

const zurueck = vonRichText(doc)
assert.deepEqual(zurueck, { einfach: true, text: 'Erster Absatz.\n\nZweiter Absatz\n\nDritter', fotoIds: ['foto1', 'foto2'] })

const fett = { nodeType: 'document', content: [{ nodeType: 'paragraph', content: [{ nodeType: 'text', value: 'x', marks: [{ type: 'bold' }] }] }] }
assert.equal(vonRichText(fett).einfach, true, 'Fettschrift ist jetzt bearbeitbar')
assert.equal(vonRichText(fett).text, '**x**')
const kursiv = { nodeType: 'document', content: [{ nodeType: 'paragraph', content: [{ nodeType: 'text', value: 'x', marks: [{ type: 'italic' }] }] }] }
assert.equal(vonRichText(kursiv).einfach, false, 'Kursiv wäre verloren')

// **fett** und [Link](url) hin und zurück
const z = zuRichText('Wir **feiern** am Freitag. Infos [hier](https://example.org/a?b=1) und [Mail](mailto:office@x.at).', [])
const k = z.content[0].content
assert.deepEqual(k.map((n) => n.nodeType), ['text', 'text', 'text', 'hyperlink', 'text', 'hyperlink', 'text'])
assert.deepEqual(k[1].marks, [{ type: 'bold' }])
assert.equal(k[3].data.uri, 'https://example.org/a?b=1')
assert.equal(k[3].content[0].value, 'hier')
assert.equal(vonRichText(z).einfach, true)
assert.equal(vonRichText(z).text, 'Wir **feiern** am Freitag. Infos [hier](https://example.org/a?b=1) und [Mail](mailto:office@x.at).')
const anfang = zuRichText('[Link](https://a.at) am Anfang', []).content[0].content
assert.equal(anfang[0].nodeType, 'text', 'Absatz beginnt mit Text (Contentful-Regel)')
assert.equal(anfang[anfang.length - 1].nodeType, 'text', 'Absatz endet mit Text')
assert.equal(zuRichText('[böse](javascript:alert(1))', []).content[0].content.some((n) => n.nodeType === 'hyperlink'), false, 'nur http(s)/mailto')
const fremdLink = { nodeType: 'document', content: [{ nodeType: 'paragraph', content: [{ nodeType: 'text', value: '', marks: [] }, { nodeType: 'hyperlink', data: { uri: 'ftp://x' }, content: [{ nodeType: 'text', value: 'x', marks: [] }] }] }] }
assert.equal(vonRichText(fremdLink).einfach, false)
const liste = { nodeType: 'document', content: [{ nodeType: 'unordered-list', content: [] }] }
assert.equal(vonRichText(liste).einfach, false)
assert.equal(vonRichText(undefined).einfach, true)
const umbruch = { nodeType: 'document', content: [{ nodeType: 'paragraph', content: [{ nodeType: 'text', value: 'a\nb', marks: [] }] }] }
assert.equal(vonRichText(umbruch).einfach, false, 'weicher Zeilenumbruch würde beim Speichern zu zwei Absätzen')

const { istNewsFoto } = await import('./assets.js')
const a = (fileName, contentType, archiv) => ({ sys: archiv ? { archivedVersion: 2 } : {}, fields: { file: { 'en-US': { fileName, contentType } } } })
assert.equal(istNewsFoto(a('neuigkeit-x.jpg', 'image/jpeg')), true)
assert.equal(istNewsFoto(a('team.jpg', 'image/jpeg')), false, 'fremdes Foto')
assert.equal(istNewsFoto(a('neuigkeit-x.pdf', 'application/pdf')), false)
assert.equal(istNewsFoto(a('neuigkeit-x.jpg', 'image/jpeg', true)), false, 'archiviert')
assert.equal(istNewsFoto(undefined), false)
const { lokal } = await import('./cma.js')
assert.deepEqual(lokal('neu', { de: 'alt-de', 'en-US': 'alt' }), { de: 'alt-de', 'en-US': 'neu' })

const gut = { titel: ' Herbstfest ', datum: '2026-10-03', text: 'Text', fotos: ['a', 'a', 'b'] }
assert.deepEqual(pruefeBeitrag(gut), { titel: 'Herbstfest', datum: '2026-10-03', text: 'Text', fotos: ['a', 'b'], veroeffentlichen: true })
assert.equal(pruefeBeitrag({ ...gut, veroeffentlichen: false }).veroeffentlichen, false, 'Entwurf')
const { statusVon } = await import('./neuigkeiten.js')
assert.equal(statusVon({ version: 3 }), 'entwurf')
assert.equal(statusVon({ version: 5, publishedVersion: 4 }), 'online')
assert.equal(statusVon({ version: 7, publishedVersion: 4 }), 'geaendert')
assert.throws(() => pruefeBeitrag({ ...gut, datum: '3.10.2026' }), Eingabefehler)
assert.throws(() => pruefeBeitrag({ ...gut, datum: '2026-13-45' }), Eingabefehler)
assert.throws(() => pruefeBeitrag({ ...gut, text: '  ' }), Eingabefehler)
assert.throws(() => pruefeBeitrag({ ...gut, titel: 'x' }), Eingabefehler)
assert.throws(() => pruefeBeitrag({ ...gut, fotos: ['../x'] }), Eingabefehler)
assert.throws(() => pruefeBeitrag({ ...gut, fotos: 'a' }), Eingabefehler)

const b = zuBeitrag(
  { sys: { id: 'n1', createdAt: '2026-03-01T10:00:00Z' }, fields: { titel: { 'en-US': 'Hallo' }, inhalt: { 'en-US': doc } } },
  new Map([['foto1', { fields: { file: { 'en-US': { url: '//images.ctfassets.net/f1.jpg' } }, description: { 'en-US': 'Kinder' } } }]])
)
assert.equal(b.datum, '2026-03-01', 'ohne Datum gilt das Erstelldatum')
assert.equal(b.veroeffentlicht, false)
assert.deepEqual(b.fotos, [{ id: 'foto1', url: 'https://images.ctfassets.net/f1.jpg', beschreibung: 'Kinder' }, { id: 'foto2', url: null, beschreibung: '' }])
console.log('neuigkeiten: alle Tests bestanden')
