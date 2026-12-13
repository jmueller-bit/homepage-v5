import { Eingabefehler, pruefeText } from './eingabe.js'

// --- Reine Hilfen (getestet in anfrage.test.mjs) ---

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const MIN_SEKUNDEN = 3 // schneller füllt kein Mensch das Formular aus

// Prüft eine Anfrage; gibt null zurück, wenn sie nach Spam aussieht (dann still „erfolgreich“ antworten)
export function pruefeAnfrage(daten, jetzt = Date.now()) {
  if (daten.website) return null // Honigtopf-Feld: für Menschen unsichtbar
  // Verstrichene Zeit im Browser statt Uhrenvergleich (verhindert stille Verluste bei verstellter Geräteuhr oder offenen Tabs)
  const dauer = daten.verstrichen !== undefined ? Number(daten.verstrichen) : jetzt - Number(daten.gestartet)
  if (!Number.isFinite(dauer) || dauer < MIN_SEKUNDEN * 1000) return null
  const email = typeof daten.email === 'string' ? daten.email.trim() : ''
  if (!EMAIL.test(email) || email.length > 200) throw new Eingabefehler('Bitte eine gültige E-Mail-Adresse eingeben.')
  return {
    name: pruefeText(daten.name, { min: 2, max: 120, name: 'Ihren Namen' }).replace(/[\r\n]+/g, ' '),
    email,
    telefon: pruefeText(daten.telefon, { max: 40, name: 'Die Telefonnummer' }),
    kind: pruefeText(daten.kind, { max: 120, name: 'Die Angabe zum Kind' }),
    nachricht: pruefeText(daten.nachricht, { max: 2000, name: 'Die Nachricht' }),
  }
}

export function mailText(a) {
  return [
    'Neue Anfrage für ein Kennenlerngespräch über die Website:',
    '',
    `Name: ${a.name}`,
    `E-Mail: ${a.email}`,
    `Telefon: ${a.telefon || '–'}`,
    `Kind (Alter/Schulstufe): ${a.kind || '–'}`,
    '',
    'Nachricht:',
    a.nachricht || '–',
    '',
    '— Antworten Sie direkt auf diese E-Mail, sie geht an die anfragende Person.',
  ].join('\n')
}

// shortcut: Zähler nur im Speicher der jeweiligen Function-Instanz (nicht global); reicht gegen einfache
// Wiederholungen. Bei echtem Missbrauch eine Vercel-Firewall-Regel (Rate Limit) für /api/anfrage setzen.
const zaehler = new Map()
export function zuVieleAnfragen(schluessel, jetzt = Date.now(), max = 5, fensterMs = 3600 * 1000) {
  const liste = (zaehler.get(schluessel) || []).filter((t) => jetzt - t < fensterMs)
  if (liste.length >= max) return true
  zaehler.set(schluessel, [...liste, jetzt])
  return false
}

// --- Versand über Resend (REST-API) ---

export async function sendeAnfrage(a) {
  const key = process.env.RESEND_API_KEY
  const an = process.env.KONTAKT_EMPFAENGER
  const von = process.env.KONTAKT_ABSENDER
  if (!key || !an || !von) throw new Error('Mailversand ist nicht eingerichtet (RESEND_API_KEY, KONTAKT_EMPFAENGER, KONTAKT_ABSENDER)')
  const antwort = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: von, to: [an], reply_to: a.email, subject: `Kennenlerngespräch: ${a.name}`, text: mailText(a) }),
  })
  if (!antwort.ok) throw new Error(`Resend ${antwort.status}: ${(await antwort.text()).slice(0, 200)}`)
}
