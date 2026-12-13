import { cma, feld, lokal } from './cma.js'
import { Eingabefehler, istId, pruefeText } from './eingabe.js'
import { veroeffentliche, archiviereWennUnbenutzt, istNewsFoto, ladeAssets } from './assets.js'

// --- Reine Hilfen (getestet in neuigkeiten.test.mjs) ---

const fotoBlock = (id) => ({ nodeType: 'embedded-asset-block', data: { target: { sys: { type: 'Link', linkType: 'Asset', id } } }, content: [] })
const textKnoten = (value, fett = false) => ({ nodeType: 'text', value, marks: fett ? [{ type: 'bold' }] : [], data: {} })

// Kleine Auszeichnung im Editor: **fett** und [Linktext](https://…) bzw. [Text](mailto:…)
const AUSZEICHNUNG = /\*\*(.+?)\*\*|\[([^\]\n]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/g

export function zeileZuKnoten(zeile) {
  const knoten = []
  let rest = 0
  for (const m of zeile.matchAll(AUSZEICHNUNG)) {
    if (m.index > rest) knoten.push(textKnoten(zeile.slice(rest, m.index)))
    if (m[1] !== undefined) knoten.push(textKnoten(m[1], true))
    else knoten.push({ nodeType: 'hyperlink', data: { uri: m[3] }, content: [textKnoten(m[2])] })
    rest = m.index + m[0].length
  }
  if (rest < zeile.length) knoten.push(textKnoten(zeile.slice(rest)))
  // Contentful verlangt Text am Anfang und Ende eines Absatzes (notfalls leer)
  if (knoten[0]?.nodeType !== 'text') knoten.unshift(textKnoten(''))
  if (knoten.at(-1).nodeType !== 'text') knoten.push(textKnoten(''))
  return knoten
}

// Text (jede Zeile ein Absatz) und Fotos (am Ende) als Contentful-Rich-Text
export function zuRichText(text, fotoIds) {
  const absaetze = text.split(/\n+/).map((z) => z.trim()).filter(Boolean)
    .map((z) => ({ nodeType: 'paragraph', data: {}, content: zeileZuKnoten(z) }))
  return { nodeType: 'document', data: {}, content: [...absaetze, ...fotoIds.map(fotoBlock)] }
}

const nurFett = (t) => (t.marks || []).every((m) => m.type === 'bold')
const ohneUmbruch = (t) => !(t.value || '').includes('\n')
const einfacherText = (t) => t.nodeType === 'text' && nurFett(t) && ohneUmbruch(t)
const einfacherLink = (k) =>
  k.nodeType === 'hyperlink' && /^(https?:\/\/|mailto:)/.test(k.data?.uri || '') &&
  k.content.every((t) => t.nodeType === 'text' && !(t.marks || []).length && ohneUmbruch(t))

const knotenZuText = (k) => {
  if (k.nodeType === 'hyperlink') return `[${k.content.map((t) => t.value).join('')}](${k.data.uri})`
  return (k.marks || []).length && k.value.trim() ? `**${k.value}**` : k.value || ''
}

// Bearbeitbar sind Absätze mit normalem oder fettem Text, Links und Fotos. Alles andere (Überschriften, Listen,
// Kursiv …) ginge beim Speichern verloren – solche Einträge bleiben in der Verwaltung nur lesbar.
export function vonRichText(doc) {
  const knoten = doc?.content || []
  const einfacherAbsatz = (n) => n.nodeType === 'paragraph' && n.content.every((k) => einfacherText(k) || einfacherLink(k))
  const einfach = knoten.every((n) => einfacherAbsatz(n) || n.nodeType === 'embedded-asset-block')
  const zeile = (n) => (einfacherAbsatz(n) ? n.content.map(knotenZuText) : n.content.map((t) => t.value || '')).join('')
  return {
    einfach,
    text: knoten.filter((n) => n.nodeType === 'paragraph').map(zeile).filter((z) => z.trim()).join('\n\n'),
    fotoIds: knoten.filter((n) => n.nodeType === 'embedded-asset-block').map((n) => n.data.target.sys.id),
  }
}

const DATUM = /^\d{4}-\d{2}-\d{2}$/
export function pruefeBeitrag(daten) {
  const { titel, datum, text, fotos } = daten
  if (typeof datum !== 'string' || !DATUM.test(datum) || Number.isNaN(Date.parse(datum))) throw new Eingabefehler('Bitte ein gültiges Datum wählen.')
  if (!Array.isArray(fotos) || fotos.length > 30 || !fotos.every(istId)) throw new Eingabefehler('Ungültige Fotos.')
  return {
    titel: pruefeText(titel, { min: 2, max: 150, name: 'einen Titel' }),
    datum,
    text: pruefeText(text, { min: 1, max: 20000, name: 'einen Text' }),
    fotos: [...new Set(fotos)],
    veroeffentlichen: daten.veroeffentlichen !== false, // false = als Entwurf speichern
  }
}

// entwurf = nie veröffentlicht · online = Website zeigt den aktuellen Stand · geaendert = online, aber neuere Fassung gespeichert
export function statusVon(sys) {
  if (!sys.publishedVersion) return 'entwurf'
  return sys.version > sys.publishedVersion + 1 ? 'geaendert' : 'online'
}

export function zuBeitrag(eintrag, assets = new Map()) {
  const { einfach, text, fotoIds } = vonRichText(feld(eintrag.fields, 'inhalt'))
  return {
    id: eintrag.sys.id,
    titel: feld(eintrag.fields, 'titel') || '(ohne Titel)',
    datum: feld(eintrag.fields, 'datum')?.slice(0, 10) || eintrag.sys.createdAt.slice(0, 10),
    veroeffentlicht: !!eintrag.sys.publishedVersion,
    status: statusVon(eintrag.sys),
    einfach,
    text,
    fotos: fotoIds.map((id) => {
      const url = feld(assets.get(id)?.fields, 'file')?.url
      return { id, url: url ? `https:${url}` : null, beschreibung: feld(assets.get(id)?.fields, 'description') || '' }
    }),
  }
}

// --- Contentful-Abläufe ---

async function holeEintrag(id) {
  const eintrag = await cma(`/entries/${id}`)
  if (eintrag.sys.contentType.sys.id !== 'newsArtikel' || eintrag.sys.archivedVersion) throw new Eingabefehler('Beitrag nicht gefunden.')
  return eintrag
}

export async function listeBeitraege() {
  const daten = await cma('/entries?content_type=newsArtikel&order=-fields.datum,-sys.createdAt&limit=200&sys.archivedAt[exists]=false')
  return daten.items.map((e) => ({ ...zuBeitrag(e), text: undefined, fotos: undefined }))
}

export async function holeBeitrag(id) {
  const eintrag = await holeEintrag(id)
  const ids = vonRichText(feld(eintrag.fields, 'inhalt')).fotoIds
  return zuBeitrag(eintrag, await ladeAssets(ids))
}

// Nur Fotos, die schon im Beitrag stehen oder hier für Neuigkeiten hochgeladen wurden – sonst könnte man
// fremde Entwürfe veröffentlichen oder später archivieren
async function pruefeFotos(neu, bisher = []) {
  const fremd = neu.filter((f) => !bisher.includes(f))
  const assets = await ladeAssets(fremd)
  if (!fremd.every((f) => istNewsFoto(assets.get(f)))) throw new Eingabefehler('Ein Foto ist ungültig. Bitte neu hochladen.')
}

async function veroeffentlicheFotos(ids) {
  for (const id of ids) await veroeffentliche(id)
}

// Nur selbst hochgeladene News-Fotos archivieren, und nur wenn sie sonst nirgends vorkommen
async function raeumeFotosAuf(ids, ausser) {
  const assets = await ladeAssets(ids)
  for (const id of ids) if (istNewsFoto(assets.get(id))) await archiviereWennUnbenutzt(id, ausser)
}

const felder = (beitrag, bisher = {}) => ({
  ...bisher,
  titel: lokal(beitrag.titel, bisher.titel),
  datum: lokal(beitrag.datum, bisher.datum),
  inhalt: lokal(zuRichText(beitrag.text, beitrag.fotos), bisher.inhalt),
})

// Fotos der Fassung, die gerade auf der Website steht (kann von der gespeicherten abweichen)
async function fotosOnline(id) {
  try {
    const daten = await cma(`/public/entries?sys.id=${id}`)
    return vonRichText(feld(daten.items[0]?.fields, 'inhalt')).fotoIds
  } catch {
    return []
  }
}

// Neuer Beitrag: veröffentlichen oder als Entwurf speichern. Vorschau und Titelbild ergänzt die Website selbst.
// Reihenfolge: Eintrag speichern, dann Fotos und Eintrag veröffentlichen – so bleibt bei einem Fehler kein Foto verwaist öffentlich
export async function legeBeitragAn(beitrag) {
  await pruefeFotos(beitrag.fotos)
  const eintrag = await cma('/entries', {
    method: 'POST',
    kopf: { 'x-contentful-content-type': 'newsArtikel' },
    body: { fields: felder(beitrag) },
  })
  if (beitrag.veroeffentlichen) {
    try {
      await veroeffentlicheFotos(beitrag.fotos)
      await cma(`/entries/${eintrag.sys.id}/published`, { method: 'PUT', version: eintrag.sys.version })
    } catch (e) {
      // Kein halber Entwurf zurücklassen, sonst entsteht beim erneuten Versuch ein Doppel
      await cma(`/entries/${eintrag.sys.id}/archived`, { method: 'PUT', version: eintrag.sys.version }).catch(() => {})
      throw e
    }
  }
  return { id: eintrag.sys.id }
}

// Als Entwurf speichern: die Website zeigt weiter die bisherige Fassung (oder nichts, wenn nie veröffentlicht).
// Veröffentlichen: neue Fassung online; Fotos, die weder in der neuen noch sonst irgendwo vorkommen, werden archiviert.
export async function aendereBeitrag(id, beitrag) {
  const eintrag = await holeEintrag(id)
  const alt = vonRichText(feld(eintrag.fields, 'inhalt'))
  if (!alt.einfach) throw new Eingabefehler('Dieser Beitrag hat Formatierungen und kann nur in Contentful bearbeitet werden.')
  await pruefeFotos(beitrag.fotos, alt.fotoIds)
  const neu = await cma(`/entries/${id}`, { method: 'PUT', version: eintrag.sys.version, body: { fields: felder(beitrag, eintrag.fields) } })
  if (!beitrag.veroeffentlichen) return { id }
  const vorher = [...new Set([...alt.fotoIds, ...(await fotosOnline(id))])]
  await veroeffentlicheFotos(beitrag.fotos)
  await cma(`/entries/${id}/published`, { method: 'PUT', version: neu.sys.version })
  await raeumeFotosAuf(vorher.filter((f) => !beitrag.fotos.includes(f)), id)
  return { id }
}

// Von der Seite nehmen: unveröffentlichen und archivieren; Fotos nur, wenn sie sonst nirgends vorkommen
export async function entferneBeitrag(id) {
  const eintrag = await holeEintrag(id)
  const fotos = [...new Set([...vonRichText(feld(eintrag.fields, 'inhalt')).fotoIds, ...(await fotosOnline(id))])]
  let version = eintrag.sys.version
  if (eintrag.sys.publishedVersion) version = (await cma(`/entries/${id}/published`, { method: 'DELETE' })).sys.version
  await cma(`/entries/${id}/archived`, { method: 'PUT', version })
  await raeumeFotosAuf(fotos, id)
}
