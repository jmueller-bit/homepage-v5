import { gleicheHerkunft, json } from './_lib/sitzung.js'
import { Eingabefehler } from './_lib/eingabe.js'
import { pruefeAnfrage, zuVieleAnfragen, sendeAnfrage } from './_lib/anfrage.js'

const FEHLER = 'Die Anfrage konnte gerade nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail.'

// Öffentliches Formular „Kennenlerngespräch“ → E-Mail ans Office
export async function POST(request) {
  if (!gleicheHerkunft(request)) return json({ success: false, error: 'Ungültige Herkunft' }, 403)
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unbekannt'
  if (zuVieleAnfragen(ip)) return json({ success: false, error: 'Zu viele Anfragen. Bitte versuchen Sie es später noch einmal.' }, 429)
  try {
    const anfrage = pruefeAnfrage(await request.json().catch(() => ({})))
    if (anfrage) await sendeAnfrage(anfrage)
    return json({ success: true })
  } catch (e) {
    if (e instanceof Eingabefehler) return json({ success: false, error: e.message }, 400)
    console.error('Anfrage fehlgeschlagen:', e)
    return json({ success: false, error: FEHLER }, 502)
  }
}
