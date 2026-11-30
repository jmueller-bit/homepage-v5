import { geschuetzt, leseJson, ok } from './route.js'
import { istId, Eingabefehler } from './eingabe.js'

const verlangeId = (id) => {
  if (!istId(id)) throw new Eingabefehler('Ungültige ID.')
  return id
}

// Baut GET/POST/PUT/DELETE für eine einfache Eintragsart
export function crud({ liste, pruefe, anlegen, aendern, entfernen, rollen }) {
  return {
    GET: geschuetzt(async (request) => ok(await liste(request)), rollen),
    POST: geschuetzt(async (request) => ok(await anlegen(pruefe(await leseJson(request))), 201), rollen),
    ...(aendern && {
      PUT: geschuetzt(async (request) => {
        const daten = await leseJson(request)
        return ok(await aendern(verlangeId(daten.id), pruefe(daten)))
      }, rollen),
    }),
    DELETE: geschuetzt(async (request) => {
      await entfernen(verlangeId((await leseJson(request)).id))
      return ok(null)
    }, rollen),
  }
}
