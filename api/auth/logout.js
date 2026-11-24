import { sitzungsCookie, gleicheHerkunft, json } from '../_lib/sitzung.js'

export async function POST(request) {
  if (!gleicheHerkunft(request)) return json({ success: false, error: 'Ungültige Herkunft' }, 403)
  return json({ success: true }, 200, { 'set-cookie': sitzungsCookie(null, request) })
}
