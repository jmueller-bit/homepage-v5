import { pruefeGoogleToken, erstelleSitzung, sitzungsCookie, json } from './sitzung.js'
import { aktuelleRolle } from './redakteure.js'

// shortcut: kein eigenes Rate-Limit; ohne gültiges Google-Token passiert nichts. Bei Missbrauch Vercel-Firewall-Regel für /api/auth setzen.
export async function anmelden(request) {

  let credential
  try {
    ;({ credential } = await request.json())
  } catch {
    return json({ success: false, error: 'Ungültige Anfrage' }, 400)
  }
  if (typeof credential !== 'string' || credential.length > 4096) {
    return json({ success: false, error: 'Ungültige Anfrage' }, 400)
  }

  let person
  try {
    person = await pruefeGoogleToken(credential)
  } catch {
    return json({ success: false, error: 'Google-Anmeldung konnte nicht geprüft werden' }, 401)
  }

  try {
    const rolle = await aktuelleRolle(person.email)
    if (!rolle) {
      return json({ success: false, error: `${person.email} ist nicht freigegeben. Bitte bei der Schulleitung melden.` }, 403)
    }
    const token = await erstelleSitzung({ ...person, rolle })
    return json({ success: true, data: { ...person, rolle } }, 200, { 'set-cookie': sitzungsCookie(token, request) })
  } catch (error) {
    console.error('Anmeldung fehlgeschlagen:', error)
    return json({ success: false, error: 'Anmeldung zurzeit nicht möglich' }, 500)
  }
}
