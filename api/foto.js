import { geschuetzt, leseJson, ok } from './_lib/route.js'
import { fuegeFotoHinzu, entferneFoto, beschreibeFoto, ordneFotos, pruefeBeschreibung, istId, Eingabefehler } from './_lib/alben.js'
import { leseFotoAnfrage } from './_lib/assets.js'

// Hochladen ins Album
export const POST = geschuetzt(async (request) => {
  const album = new URL(request.url).searchParams.get('album')
  if (!istId(album)) throw new Eingabefehler('Ungültige Album-ID.')
  return ok(await fuegeFotoHinzu(album, await leseFotoAnfrage(request)), 201)
})

// Beschreibung ändern ({ album, foto, beschreibung }) oder Reihenfolge setzen ({ album, reihenfolge: [ids] })
export const PUT = geschuetzt(async (request) => {
  const { album, foto, beschreibung, reihenfolge } = await leseJson(request)
  if (!istId(album)) throw new Eingabefehler('Ungültige Album-ID.')
  if (reihenfolge !== undefined) await ordneFotos(album, reihenfolge)
  else {
    if (!istId(foto)) throw new Eingabefehler('Ungültige ID.')
    await beschreibeFoto(album, foto, pruefeBeschreibung(beschreibung))
  }
  return ok(null)
})

// Aus dem Album nehmen (archiviert, nicht endgültig gelöscht)
export const DELETE = geschuetzt(async (request) => {
  const { album, foto } = await leseJson(request)
  if (!istId(album) || !istId(foto)) throw new Eingabefehler('Ungültige ID.')
  await entferneFoto(album, foto)
  return ok(null)
})
