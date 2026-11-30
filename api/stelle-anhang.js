import { geschuetzt, ok } from './_lib/route.js'
import { lesePdfAnfrage, legeFotoAn, PRAEFIX } from './_lib/assets.js'

// PDF zur Stellenanzeige: bleibt Entwurf, bis die Anzeige gespeichert wird
export const POST = geschuetzt(async (request) => ok(await legeFotoAn(await lesePdfAnfrage(request, PRAEFIX.stelle), { veroeffentlichen: false }), 201), ['admin'])
