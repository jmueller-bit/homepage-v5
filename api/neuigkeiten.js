import { geschuetzt, leseJson, ok } from './_lib/route.js'
import { listeBeitraege, holeBeitrag, legeBeitragAn, aendereBeitrag, entferneBeitrag, pruefeBeitrag } from './_lib/neuigkeiten.js'
import { istId, Eingabefehler } from './_lib/eingabe.js'

const verlangeId = (id) => {
  if (!istId(id)) throw new Eingabefehler('Ungültige Beitrags-ID.')
  return id
}

export const GET = geschuetzt(async (request) => {
  const id = new URL(request.url).searchParams.get('id')
  return ok(id === null ? await listeBeitraege() : await holeBeitrag(verlangeId(id)))
})

export const POST = geschuetzt(async (request) => ok(await legeBeitragAn(pruefeBeitrag(await leseJson(request))), 201))

export const PUT = geschuetzt(async (request) => {
  const daten = await leseJson(request)
  return ok(await aendereBeitrag(verlangeId(daten.id), pruefeBeitrag(daten)))
})

export const DELETE = geschuetzt(async (request) => {
  const { id } = await leseJson(request)
  await entferneBeitrag(verlangeId(id))
  return ok(null)
})
