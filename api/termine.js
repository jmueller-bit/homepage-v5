import { crud } from './_lib/crud.js'
import { listeTermine, pruefeTermin, legeTerminAn, aendereTermin, entferneTermin } from './_lib/termine.js'

export const { GET, POST, PUT, DELETE } = crud({
  liste: listeTermine, pruefe: pruefeTermin, anlegen: legeTerminAn, aendern: aendereTermin, entfernen: entferneTermin,
})
