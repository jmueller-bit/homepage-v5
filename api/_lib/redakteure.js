// Wer darf in den Verwaltungsbereich? Admins nur aus ADMIN_EMAILS (Vercel-Einstellungen),
// Lehrer:innen aus veröffentlichten Einträgen des Contentful-Typs „redakteur“ (Feld email).
// Admin kommt bewusst nie aus Contentful: dort kann jede:r mit Redaktionsrechten Einträge anlegen.

// Contentful liefert Felder je Sprache ({ "de": "…" }); wir nehmen den ersten Wert
const wert = (feld) => (feld && typeof feld === 'object' ? Object.values(feld)[0] : feld)

export function rolleFuer(email, { adminEmails = '', eintraege = [] } = {}) {
  const e = String(email || '').trim().toLowerCase()
  if (!e) return null
  const admins = adminEmails.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean)
  if (admins.includes(e)) return 'admin'
  const treffer = eintraege.find(
    (x) => x.sys?.publishedVersion && !x.sys?.archivedVersion && String(wert(x.fields?.email) || '').trim().toLowerCase() === e
  )
  return treffer ? 'lehrer' : null
}

export async function ladeRedakteure() {
  const space = process.env.VITE_CONTENTFUL_SPACE_ID
  const env = process.env.VITE_CONTENTFUL_ENVIRONMENT || 'master'
  const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  if (!space || !token) return []
  const url = `https://api.contentful.com/spaces/${space}/environments/${env}/entries?content_type=redakteur&limit=500`
  const antwort = await fetch(url, { headers: { authorization: `Bearer ${token}` } })
  // Typ noch nicht angelegt: dann gelten nur die ADMIN_EMAILS
  if (antwort.status === 400 || antwort.status === 404) return []
  if (!antwort.ok) throw new Error(`Contentful antwortet mit ${antwort.status}`)
  const daten = await antwort.json()
  return daten.items || []
}

export async function aktuelleRolle(email) {
  const adminEmails = process.env.ADMIN_EMAILS || ''
  // Admins brauchen Contentful nicht: so bleibt der Zugang auch bei einem Contentful-Ausfall offen
  if (rolleFuer(email, { adminEmails }) === 'admin') return 'admin'
  return rolleFuer(email, { eintraege: await ladeRedakteure() })
}
