// Schlanker Zugriff auf die Contentful Management API (nur am Server, Token nie im Browser)
const SPRACHE = 'en-US' // Standardsprache des Space alz-home; alle Felder liegen dort

function basis() {
  const space = process.env.VITE_CONTENTFUL_SPACE_ID
  const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  if (!space || !token) throw new Error('Contentful Management ist nicht eingerichtet')
  const env = process.env.VITE_CONTENTFUL_ENVIRONMENT || 'master'
  return { token, space, url: `https://api.contentful.com/spaces/${space}/environments/${env}` }
}

export class CmaFehler extends Error {
  constructor(status, text) {
    super(`Contentful ${status}: ${text.slice(0, 200)}`)
    this.status = status
  }
}

// Contentful erlaubt nur wenige Anfragen pro Sekunde; bei 429 so lange warten, wie der Server sagt, dann erneut
const VERSUCHE_429 = 4
export async function mitWiederholung(senden, warte = (ms) => new Promise((r) => setTimeout(r, ms))) {
  for (let versuch = 0; ; versuch += 1) {
    const antwort = await senden()
    if (antwort.status !== 429 || versuch >= VERSUCHE_429) return antwort
    const sekunden = Number(antwort.headers.get('x-contentful-ratelimit-reset')) || 2 ** versuch
    await warte(Math.min(sekunden, 10) * 1000 + Math.random() * 250)
  }
}

export async function cma(pfad, { method = 'GET', body, version, kopf = {} } = {}) {
  const { token, url } = basis()
  const antwort = await mitWiederholung(() => fetch(`${url}${pfad}`, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/vnd.contentful.management.v1+json',
      ...(version !== undefined && { 'x-contentful-version': String(version) }),
      ...kopf,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  }))
  if (!antwort.ok) throw new CmaFehler(antwort.status, await antwort.text())
  return antwort.status === 204 ? null : antwort.json()
}

// Rohe Bilddaten in Contentfuls Upload-Speicher legen; liefert die Upload-ID
export async function hochladen(bytes) {
  const { token, space } = basis()
  const antwort = await mitWiederholung(() => fetch(`https://upload.contentful.com/spaces/${space}/uploads`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/octet-stream' },
    body: bytes,
  }))
  if (!antwort.ok) throw new CmaFehler(antwort.status, await antwort.text())
  return (await antwort.json()).sys.id
}

export const feld = (fields, name) => fields?.[name]?.[SPRACHE]
export const lokal = (wert, bisher = {}) => ({ ...bisher, [SPRACHE]: wert }) // andere Sprachen bleiben erhalten
export { SPRACHE }
