import { crud } from './_lib/crud.js'
import { listeZugaenge, pruefeZugang, legeZugangAn, entferneZugang } from './_lib/zugaenge.js'

export const { GET, POST, DELETE } = crud({
  liste: listeZugaenge, pruefe: pruefeZugang, anlegen: legeZugangAn, entfernen: entferneZugang, rollen: ['admin'],
})
