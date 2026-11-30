import { verlangeSitzung, gleicheHerkunft, json } from './sitzung.js'
import { Eingabefehler } from './eingabe.js'
import { CmaFehler } from './cma.js'
import { beschreibe, schreibe } from './protokoll.js'

// Gemeinsamer Schutz für Admin-Routen: Herkunft (bei schreibenden Anfragen), Anmeldung, Rolle, Fehlerantworten
export function geschuetzt(handler, rollen = ['lehrer', 'admin']) {
  return async (request) => {
    if (request.method !== 'GET' && !gleicheHerkunft(request)) {
      return json({ success: false, error: 'Ungültige Herkunft' }, 403)
    }
    const { sitzung, fehler } = await verlangeSitzung(request, rollen)
    if (fehler) return fehler
    try {
      // JSON-Inhalt vorab sichern, weil der Handler den Body verbraucht (nur für das Protokoll)
      const istJson = (request.headers.get('content-type') || '').includes('json')
      const daten = request.method !== 'GET' && istJson ? await request.clone().json().catch(() => ({})) : {}
      const antwort = await handler(request, sitzung)
      if (request.method !== 'GET' && antwort.ok) await protokolliere(request, sitzung, daten, antwort)
      return antwort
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

// Ein Fehler beim Protokollieren darf die eigentliche Aktion nie scheitern lassen
async function protokolliere(request, sitzung, daten, antwort) {
  try {
    const url = new URL(request.url)
    const eintrag = beschreibe({
      method: request.method,
      pfad: url.pathname,
      query: Object.fromEntries(url.searchParams),
      daten,
      antwort: (await antwort.clone().json().catch(() => ({})))?.data,
    })
    if (eintrag) await schreibe({ wer: sitzung.email, ...eintrag })
  } catch (e) {
    console.error('Protokoll fehlgeschlagen:', e)
  }
}
