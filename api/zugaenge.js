import { crud } from './_lib/crud.js'
import { listeZugaenge, pruefeZugang, legeZugangAn, entferneZugang } from './_lib/zugaenge.js'
import { listeProtokoll } from './_lib/protokoll.js'

// GET ?ansicht=protokoll liefert das Änderungsprotokoll (hier statt eigener Function: Vercel Hobby erlaubt nur 12)
const liste = (request) => (new URL(request.url).searchParams.get('ansicht') === 'protokoll' ? listeProtokoll() : listeZugaenge())

export const { GET, POST, DELETE } = crud({
  liste, pruefe: pruefeZugang, anlegen: legeZugangAn, entfernen: entferneZugang, rollen: ['admin'],
})
