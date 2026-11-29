import { cma, feld } from './cma.js'
import { Eingabefehler } from './eingabe.js'

// Allgemeine Abläufe für einfache Contentful-Einträge (Termine, Team, Zugänge)

export async function listeEintraege(typ, order) {
  const daten = await cma(`/entries?content_type=${typ}&order=${order}&limit=500&sys.archivedAt[exists]=false`)
  return daten.items
}

export async function holeEintrag(typ, id) {
  const eintrag = await cma(`/entries/${id}`)
  if (eintrag.sys.contentType.sys.id !== typ || eintrag.sys.archivedVersion) throw new Eingabefehler('Eintrag nicht gefunden.')
  return eintrag
}

export async function legeEintragAn(typ, fields, vorVeroeffentlichen = async () => {}) {
  const eintrag = await cma('/entries', { method: 'POST', kopf: { 'x-contentful-content-type': typ }, body: { fields } })
  try {
    await vorVeroeffentlichen()
    await cma(`/entries/${eintrag.sys.id}/published`, { method: 'PUT', version: eintrag.sys.version })
  } catch (e) {
    // Kein halber Entwurf zurücklassen, sonst entsteht beim erneuten Versuch ein Doppel
    await cma(`/entries/${eintrag.sys.id}/archived`, { method: 'PUT', version: eintrag.sys.version }).catch(() => {})
    throw e
  }
  return eintrag.sys.id
}

// Speichert; veröffentlicht nur, wenn der Eintrag schon online war (bewusst Offline-Genommenes bleibt offline)
export async function aendereEintrag(typ, id, neueFelder, vorVeroeffentlichen = async () => {}) {
  const eintrag = await holeEintrag(typ, id)
  const neu = await cma(`/entries/${id}`, { method: 'PUT', version: eintrag.sys.version, body: { fields: neueFelder(eintrag.fields) } })
  if (eintrag.sys.publishedVersion) {
    await vorVeroeffentlichen()
    await cma(`/entries/${id}/published`, { method: 'PUT', version: neu.sys.version })
  }
  return eintrag
}

// Von der Seite nehmen: unveröffentlichen und archivieren (in Contentful wiederherstellbar)
export async function archiviereEintrag(typ, id) {
  const eintrag = await holeEintrag(typ, id)
  let version = eintrag.sys.version
  if (eintrag.sys.publishedVersion) version = (await cma(`/entries/${id}/published`, { method: 'DELETE' })).sys.version
  await cma(`/entries/${id}/archived`, { method: 'PUT', version })
  return eintrag
}

export const basis = (e) => ({ id: e.sys.id, veroeffentlicht: !!e.sys.publishedVersion })
export { feld }
