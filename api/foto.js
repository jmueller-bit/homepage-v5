import { geschuetzt, leseJson, ok } from './_lib/route.js'
import { fuegeFotoHinzu, entferneFoto, beschreibeFoto, pruefeBeschreibung, istId, Eingabefehler } from './_lib/alben.js'

const TYPEN = ['image/jpeg', 'image/png', 'image/webp']
const MAX_BYTES = 4_400_000 // knapp unter Vercels Grenze von 4,5 MB je Anfrage; das Handy verkleinert vorher

// Die ersten Bytes müssen zum angegebenen Bildtyp passen (der Header allein kommt vom Browser)
const hex = (b, von, bis) => [...b.slice(von, bis)].map((x) => x.toString(16).padStart(2, '0')).join('')
export function passtZumTyp(b, typ) {
  if (typ === 'image/jpeg') return hex(b, 0, 3) === 'ffd8ff'
  if (typ === 'image/png') return hex(b, 0, 8) === '89504e470d0a1a0a'
  if (typ === 'image/webp') return hex(b, 0, 4) === '52494646' && hex(b, 8, 12) === '57454250'
  return false
}

// Hochladen: Rohdaten im Body, Angaben in der URL (Dateiname/Beschreibung URL-kodiert)
export const POST = geschuetzt(async (request) => {
  const p = new URL(request.url).searchParams
  const album = p.get('album')
  if (!istId(album)) throw new Eingabefehler('Ungültige Album-ID.')
  if (p.get('einwilligung') !== 'ja') throw new Eingabefehler('Bitte bestätigen, dass die Eltern zugestimmt haben.')
  const typ = (request.headers.get('content-type') || '').split(';')[0]
  if (!TYPEN.includes(typ)) throw new Eingabefehler('Nur JPEG-, PNG- oder WebP-Fotos.')
  const bytes = new Uint8Array(await request.arrayBuffer())
  if (!bytes.length || bytes.length > MAX_BYTES) throw new Eingabefehler('Das Foto ist zu groß.')
  if (!passtZumTyp(bytes, typ)) throw new Eingabefehler('Die Datei ist kein gültiges Foto.')
  const endung = typ.split('/')[1].replace('jpeg', 'jpg')
  const dateiname = `${(p.get('name') || 'foto').replace(/[^\w.-]+/g, '-').slice(0, 60)}.${endung}`
  const beschreibung = pruefeBeschreibung(p.get('beschreibung'))
  const titel = beschreibung || dateiname
  return ok(await fuegeFotoHinzu(album, { bytes, typ, dateiname, beschreibung, titel }), 201)
})

// Beschreibung ändern
export const PUT = geschuetzt(async (request) => {
  const { album, foto, beschreibung } = await leseJson(request)
  if (!istId(album) || !istId(foto)) throw new Eingabefehler('Ungültige ID.')
  await beschreibeFoto(album, foto, pruefeBeschreibung(beschreibung))
  return ok(null)
})

// Aus dem Album nehmen (archiviert, nicht endgültig gelöscht)
export const DELETE = geschuetzt(async (request) => {
  const { album, foto } = await leseJson(request)
  if (!istId(album) || !istId(foto)) throw new Eingabefehler('Ungültige ID.')
  await entferneFoto(album, foto)
  return ok(null)
})
