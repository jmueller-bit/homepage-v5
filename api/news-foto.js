import { geschuetzt, ok } from './_lib/route.js'
import { leseFotoAnfrage, legeFotoAn, NEWS_PRAEFIX } from './_lib/assets.js'

// Foto für einen Beitrag: bleibt Entwurf, bis der Beitrag gespeichert wird (dann veröffentlicht)
export const POST = geschuetzt(async (request) => ok(await legeFotoAn(await leseFotoAnfrage(request, NEWS_PRAEFIX), { veroeffentlichen: false }), 201))
