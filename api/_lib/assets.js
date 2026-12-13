import { cma, hochladen, feld, lokal, SPRACHE } from './cma.js'
import { Eingabefehler, pruefeBeschreibung } from './eingabe.js'

const TYPEN = ['image/jpeg', 'image/png', 'image/webp']
const MAX_BYTES = 4_400_000 // knapp unter Vercels Grenze von 4,5 MB je Anfrage; das Handy verkleinert vorher

// Die ersten Bytes müssen zum angegebenen Bildtyp passen (der Header allein kommt vom Browser)
const hex = (b, von, bis) => [...b.slice(von, bis)].map((x) => x.toString(16).padStart(2, '0')).join('')
export function passtZumTyp(b, typ) {
  if (typ === 'image/jpeg') return hex(b, 0, 3) === 'ffd8ff'
  if (typ === 'image/png') return hex(b, 0, 8) === '89504e470d0a1a0a'
  if (typ === 'image/webp') return hex(b, 0, 4) === '52494646' && hex(b, 8, 12) === '57454250'
  if (typ === 'application/pdf') return hex(b, 0, 5) === '255044462d' // %PDF-
  return false
}

// Foto-Upload: Rohdaten im Body, Angaben in der URL (name, beschreibung, einwilligung=ja)
export async function leseFotoAnfrage(request, praefix = '') {
  const p = new URL(request.url).searchParams
  if (p.get('einwilligung') !== 'ja') throw new Eingabefehler('Bitte bestätigen, dass die Eltern zugestimmt haben.')
  return leseDatei(request, praefix, { typen: TYPEN, was: 'Foto', falsch: 'Nur JPEG-, PNG- oder WebP-Fotos.' })
}

// PDF-Anhang (z. B. Stellenausschreibung)
export const lesePdfAnfrage = (request, praefix) =>
  leseDatei(request, praefix, { typen: ['application/pdf'], was: 'PDF', falsch: 'Bitte eine PDF-Datei wählen.' })

async function leseDatei(request, praefix, { typen, was, falsch }) {
  const p = new URL(request.url).searchParams
  const typ = (request.headers.get('content-type') || '').split(';')[0]
  if (!typen.includes(typ)) throw new Eingabefehler(falsch)
  const bytes = new Uint8Array(await request.arrayBuffer())
  if (!bytes.length || bytes.length > MAX_BYTES) throw new Eingabefehler(`Die Datei ist zu groß (höchstens 4 MB).`)
  if (!passtZumTyp(bytes, typ)) throw new Eingabefehler(`Die Datei ist kein gültiges ${was}.`)
  const endung = typ.split('/')[1].replace('jpeg', 'jpg')
  const dateiname = `${praefix}${(p.get('name') || 'foto').replace(/[^\w.-]+/g, '-').slice(0, 60)}.${endung}`
  const beschreibung = pruefeBeschreibung(p.get('beschreibung'))
  return { bytes, typ, dateiname, beschreibung, titel: beschreibung || dateiname }
}

async function warteAufVerarbeitung(assetId) {
  for (let i = 0; i < 20; i += 1) {
    const asset = await cma(`/assets/${assetId}`)
    if (feld(asset.fields, 'file')?.url) return asset
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('Contentful hat das Foto nicht rechtzeitig verarbeitet')
}

// Legt das Foto an und lässt es verarbeiten; veröffentlicht nur auf Wunsch
export async function legeFotoAn({ bytes, typ, dateiname, beschreibung, titel }, { veroeffentlichen }) {
  const uploadId = await hochladen(bytes)
  const asset = await cma('/assets', {
    method: 'POST',
    body: {
      fields: {
        title: lokal(titel),
        description: lokal(beschreibung),
        file: lokal({ contentType: typ, fileName: dateiname, uploadFrom: { sys: { type: 'Link', linkType: 'Upload', id: uploadId } } }),
      },
    },
  })
  try {
    await cma(`/assets/${asset.sys.id}/files/${SPRACHE}/process`, { method: 'PUT', version: asset.sys.version })
    const fertig = await warteAufVerarbeitung(asset.sys.id)
    if (veroeffentlichen) await cma(`/assets/${asset.sys.id}/published`, { method: 'PUT', version: fertig.sys.version })
    return { id: asset.sys.id, url: `https:${feld(fertig.fields, 'file').url}`, beschreibung, name: dateiname }
  } catch (e) {
    await raeumeAuf(asset.sys.id)
    throw e
  }
}

// Fotos aus der Verwaltung tragen je Zweck ein Präfix im Dateinamen (vom Server gesetzt, nicht fälschbar)
export const PRAEFIX = { neuigkeit: 'neuigkeit-', team: 'team-', stelle: 'stelle-' }
export const NEWS_PRAEFIX = PRAEFIX.neuigkeit
export const istEigenesFoto = (asset, praefix, typ = 'image/') => {
  const datei = feld(asset?.fields, 'file')
  return !!datei?.fileName?.startsWith(praefix) && !!datei.contentType?.startsWith(typ) && !asset.sys.archivedVersion
}
export const istNewsFoto = (asset) => istEigenesFoto(asset, PRAEFIX.neuigkeit)

export async function veroeffentliche(assetId) {
  const asset = await cma(`/assets/${assetId}`)
  if (asset.sys.archivedVersion) throw new Eingabefehler('Ein Foto wurde inzwischen entfernt. Bitte neu hochladen.')
  if (asset.sys.publishedVersion && asset.sys.version === asset.sys.publishedVersion + 1) return
  await cma(`/assets/${assetId}/published`, { method: 'PUT', version: asset.sys.version })
}

// Unveröffentlichen und archivieren (in Contentful wiederherstellbar)
export async function archiviere(assetId) {
  const asset = await cma(`/assets/${assetId}`)
  if (asset.sys.archivedVersion) return
  let version = asset.sys.version
  if (asset.sys.publishedVersion) version = (await cma(`/assets/${assetId}/published`, { method: 'DELETE' })).sys.version
  await cma(`/assets/${assetId}/archived`, { method: 'PUT', version })
}

// Wie archiviere, aber ohne Fehler nach außen: für Aufräumarbeiten nach einem anderen Fehler
export async function raeumeAuf(assetId) {
  try {
    await archiviere(assetId)
  } catch (e) {
    console.error(`Aufräumen von Foto ${assetId} fehlgeschlagen:`, e)
  }
}

// Assets in 100er-Paketen laden (Contentful liefert höchstens 100 je Anfrage)
export async function ladeAssets(ids) {
  const karte = new Map()
  for (let i = 0; i < ids.length; i += 100) {
    const daten = await cma(`/assets?sys.id[in]=${ids.slice(i, i + 100).join(',')}&limit=100`)
    daten.items.forEach((a) => karte.set(a.sys.id, a))
  }
  return karte
}

// Archiviert ein Foto nur, wenn kein anderer (nicht archivierter) Eintrag es noch verwendet
export async function archiviereWennUnbenutzt(assetId, ausser) {
  const daten = await cma(`/entries?links_to_asset=${assetId}&limit=100`)
  const andere = daten.items.filter((e) => e.sys.id !== ausser && !e.sys.archivedVersion)
  if (!andere.length) await raeumeAuf(assetId)
}
