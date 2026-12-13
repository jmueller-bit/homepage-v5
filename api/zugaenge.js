import { crud } from './_lib/crud.js'
import { listeZugaenge, pruefeZugang, legeZugangAn, entferneZugang } from './_lib/zugaenge.js'
import { listeProtokoll } from './_lib/protokoll.js'
import { ladeStatistik } from './_lib/statistik.js'

// GET ?ansicht=protokoll|statistik liefert Protokoll bzw. Besuchsstatistik (spart eigene Functions: Vercel Hobby erlaubt nur 12)
const liste = (request) => {
  const ansicht = new URL(request.url).searchParams.get('ansicht')
  if (ansicht === 'protokoll') return listeProtokoll()
  if (ansicht === 'statistik') return ladeStatistik(request)
  return listeZugaenge()
}

export const { GET, POST, DELETE } = crud({
  liste, pruefe: pruefeZugang, anlegen: legeZugangAn, entfernen: entferneZugang, rollen: ['admin'],
})
