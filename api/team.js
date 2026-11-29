import { crud } from './_lib/crud.js'
import { listeTeam, pruefePerson, legePersonAn, aenderePerson, entfernePerson } from './_lib/team.js'

export const { GET, POST, PUT, DELETE } = crud({
  liste: listeTeam, pruefe: pruefePerson, anlegen: legePersonAn, aendern: aenderePerson, entfernen: entfernePerson, rollen: ['admin'],
})
