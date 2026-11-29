import { geschuetzt, ok } from './_lib/route.js'
import { leseFotoAnfrage, legeFotoAn, PRAEFIX } from './_lib/assets.js'
import { json } from './_lib/sitzung.js'

// Foto für einen Beitrag (zweck=neuigkeit) oder ein Porträt (zweck=team, nur Admin):
// bleibt Entwurf, bis der Eintrag gespeichert wird (dann veröffentlicht)
export const POST = geschuetzt(async (request, sitzung) => {
  const zweck = new URL(request.url).searchParams.get('zweck') || 'neuigkeit'
  if (!PRAEFIX[zweck]) return json({ success: false, error: 'Unbekannter Zweck.' }, 400)
  if (zweck === 'team' && sitzung.rolle !== 'admin') return json({ success: false, error: 'Keine Berechtigung' }, 403)
  return ok(await legeFotoAn(await leseFotoAnfrage(request, PRAEFIX[zweck]), { veroeffentlichen: false }), 201)
})
