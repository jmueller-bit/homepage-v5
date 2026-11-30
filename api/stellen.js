import { crud } from './_lib/crud.js'
import { listeStellen, pruefeStelle, legeStelleAn, aendereStelle, entferneStelle } from './_lib/stellen.js'

export const { GET, POST, PUT, DELETE } = crud({
  liste: listeStellen, pruefe: pruefeStelle, anlegen: legeStelleAn, aendern: aendereStelle, entfernen: entferneStelle, rollen: ['admin'],
})
