import { geschuetzt, leseJson, ok } from './_lib/route.js'
import { listeAlben, holeAlbum, legeAlbumAn, pruefeTitel, istId, Eingabefehler } from './_lib/alben.js'

export const GET = geschuetzt(async (request) => {
  const id = new URL(request.url).searchParams.get('id')
  if (id === null) return ok(await listeAlben())
  if (!istId(id)) throw new Eingabefehler('Ungültige Album-ID.')
  return ok(await holeAlbum(id))
})

export const POST = geschuetzt(async (request) => {
  const { titel } = await leseJson(request)
  return ok(await legeAlbumAn(pruefeTitel(titel)), 201)
})
