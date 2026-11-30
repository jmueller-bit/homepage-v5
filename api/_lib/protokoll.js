import { cma, lokal } from './cma.js'

// Wer hat wann was geändert. Einträge vom Typ „protokoll“ bleiben Entwurf (nie öffentlich).

const BEREICH = {
  alben: 'Fotoalbum', foto: 'Foto', neuigkeiten: 'Beitrag', termine: 'Termin', team: 'Person im Team',
  stellen: 'Stellenanzeige', zugaenge: 'Zugang',
}
const VERB = { POST: 'angelegt', PUT: 'geändert', DELETE: 'entfernt' }
const NICHT_PROTOKOLLIEREN = new Set(['datei', 'auth', 'anfrage']) // Entwurf-Uploads, Anmeldung, öffentliches Formular

// Reine Beschreibung aus Anfrage und Antwort (getestet in protokoll.test.mjs); null = nicht protokollieren
export function beschreibe({ method, pfad, query = {}, daten = {}, antwort = {} }) {
  const route = pfad.replace(/^\/api\//, '').replace(/\.js$/, '').split('/')[0]
  if (NICHT_PROTOKOLLIEREN.has(route) || !VERB[method]) return null
  const bereich = BEREICH[route] || route
  const name = daten.titel || daten.position || daten.name || daten.email || ''
  const eintrag = daten.id || daten.album || query.album || antwort?.id || ''
  let aktion = `${bereich} ${VERB[method]}`
  if (route === 'foto' && method === 'POST') aktion = 'Foto hochgeladen'
  if (route === 'foto' && daten.reihenfolge) aktion = 'Fotos im Album umsortiert'
  if (route === 'foto' && method === 'PUT' && !daten.reihenfolge) aktion = 'Bildbeschreibung geändert'
  if (route === 'alben' && method === 'PUT') aktion = 'Alben in der Galerie umsortiert'
  if (route === 'neuigkeiten' && method !== 'DELETE') aktion = daten.veroeffentlichen === false ? `Beitrag als Entwurf gespeichert` : `Beitrag veröffentlicht`
  if (route === 'zugaenge' && method === 'POST') aktion = 'Zugang freigegeben'
  if (route === 'zugaenge' && method === 'DELETE') aktion = 'Zugang entzogen'
  return { aktion: (name ? `${aktion}: ${name}` : aktion).slice(0, 250), eintrag: String(eintrag).slice(0, 64) }
}

const BEHALTEN = 500

export async function schreibe({ wer, aktion, eintrag }, jetzt = new Date()) {
  await cma('/entries', {
    method: 'POST',
    kopf: { 'x-contentful-content-type': 'protokoll' },
    body: { fields: { wann: lokal(jetzt.toISOString()), wer: lokal(wer), aktion: lokal(aktion), ...(eintrag && { eintrag: lokal(eintrag) }) } },
  })
  // Gelegentlich aufräumen: nur die letzten 500 Einträge behalten
  if (Math.random() < 0.05) await raeumeAuf()
}

async function raeumeAuf() {
  const daten = await cma(`/entries?content_type=protokoll&order=-fields.wann&skip=${BEHALTEN}&limit=100`)
  for (const e of daten.items) await cma(`/entries/${e.sys.id}`, { method: 'DELETE' })
}

export async function listeProtokoll() {
  const daten = await cma('/entries?content_type=protokoll&order=-fields.wann&limit=200')
  const f = (e, k) => e.fields[k]?.['en-US'] ?? ''
  return daten.items.map((e) => ({ id: e.sys.id, wann: f(e, 'wann'), wer: f(e, 'wer'), aktion: f(e, 'aktion'), eintrag: f(e, 'eintrag') }))
}
