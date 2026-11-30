import { geschuetzt, ok } from './_lib/route.js'
import { leseFotoAnfrage, lesePdfAnfrage, legeFotoAn, PRAEFIX } from './_lib/assets.js'
import { json } from './_lib/sitzung.js'

// Upload für Einträge, der bis zum Speichern Entwurf bleibt (eine Function statt mehrerer: Vercel Hobby erlaubt nur 12).
// zweck=neuigkeit (Foto, alle) · team (Foto, nur Admin) · stelle (PDF, nur Admin)
const ZWECKE = {
  neuigkeit: { lesen: leseFotoAnfrage, nurAdmin: false },
  team: { lesen: leseFotoAnfrage, nurAdmin: true },
  stelle: { lesen: lesePdfAnfrage, nurAdmin: true },
}

export const POST = geschuetzt(async (request, sitzung) => {
  const zweck = new URL(request.url).searchParams.get('zweck') || 'neuigkeit'
  const z = ZWECKE[zweck]
  if (!z) return json({ success: false, error: 'Unbekannter Zweck.' }, 400)
  if (z.nurAdmin && sitzung.rolle !== 'admin') return json({ success: false, error: 'Keine Berechtigung' }, 403)
  return ok(await legeFotoAn(await z.lesen(request, PRAEFIX[zweck]), { veroeffentlichen: false }), 201)
})
