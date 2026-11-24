import { pruefeSitzung, leseCookie, json } from '../_lib/sitzung.js'

export async function GET(request) {
  try {
    const sitzung = await pruefeSitzung(leseCookie(request))
    return json({ success: true, data: sitzung })
  } catch (error) {
    console.error('Sitzung prüfen fehlgeschlagen:', error)
    return json({ success: false, error: 'Verwaltung ist nicht eingerichtet' }, 500)
  }
}
