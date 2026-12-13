import { pruefeSitzung, leseCookie, sitzungsCookie, gleicheHerkunft, json } from './_lib/sitzung.js'
import { aktuelleRolle } from './_lib/redakteure.js'
import { anmelden } from './_lib/anmeldung.js'

// Anmeldung in einer Function (Vercel Hobby erlaubt nur 12): GET = aktuelle Sitzung,
// POST ?aktion=login (Google-Token) bzw. ?aktion=logout
export async function GET(request) {
  try {
    const sitzung = await pruefeSitzung(leseCookie(request))
    if (!sitzung) return json({ success: true, data: null })
    const rolle = await aktuelleRolle(sitzung.email)
    if (!rolle) return json({ success: true, data: null }, 200, { 'set-cookie': sitzungsCookie(null, request) })
    return json({ success: true, data: { ...sitzung, rolle } })
  } catch (error) {
    console.error('Sitzung prüfen fehlgeschlagen:', error)
    return json({ success: false, error: 'Verwaltung ist nicht eingerichtet' }, 500)
  }
}

export async function POST(request) {
  if (!gleicheHerkunft(request)) return json({ success: false, error: 'Ungültige Herkunft' }, 403)
  const aktion = new URL(request.url).searchParams.get('aktion')
  if (aktion === 'logout') return json({ success: true }, 200, { 'set-cookie': sitzungsCookie(null, request) })
  if (aktion === 'login') return anmelden(request)
  return json({ success: false, error: 'Unbekannte Aktion' }, 400)
}
