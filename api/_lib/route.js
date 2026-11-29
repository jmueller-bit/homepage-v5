import { verlangeSitzung, gleicheHerkunft, json } from './sitzung.js'
import { Eingabefehler } from './eingabe.js'
import { CmaFehler } from './cma.js'

// Gemeinsamer Schutz für Admin-Routen: Herkunft (bei schreibenden Anfragen), Anmeldung, Rolle, Fehlerantworten
export function geschuetzt(handler, rollen = ['lehrer', 'admin']) {
  return async (request) => {
    if (request.method !== 'GET' && !gleicheHerkunft(request)) {
      return json({ success: false, error: 'Ungültige Herkunft' }, 403)
    }
    const { sitzung, fehler } = await verlangeSitzung(request, rollen)
    if (fehler) return fehler
    try {
      return await handler(request, sitzung)
    } catch (e) {
      if (e instanceof Eingabefehler) return json({ success: false, error: e.message }, 400)
      if (e instanceof CmaFehler && e.status === 404) return json({ success: false, error: 'Nicht gefunden.' }, 404)
      console.error('Verwaltung:', e)
      return json({ success: false, error: 'Das hat nicht geklappt. Bitte gleich noch einmal versuchen.' }, 500)
    }
  }
}

export async function leseJson(request) {
  try {
    return await request.json()
  } catch {
    throw new Eingabefehler('Ungültige Anfrage.')
  }
}

export const ok = (data, status = 200) => json({ success: true, data }, status)
