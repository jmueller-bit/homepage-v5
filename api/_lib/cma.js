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

export async function cma(pfad, { method = 'GET', body, version, kopf = {} } = {}) {
  const { token, url } = basis()
  const antwort = await fetch(`${url}${pfad}`, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/vnd.contentful.management.v1+json',
      ...(version !== undefined && { 'x-contentful-version': String(version) }),
      ...kopf,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!antwort.ok) throw new CmaFehler(antwort.status, await antwort.text())
  return antwort.status === 204 ? null : antwort.json()
}

// Rohe Bilddaten in Contentfuls Upload-Speicher legen; liefert die Upload-ID
export async function hochladen(bytes) {
  const { token, space } = basis()
  const antwort = await fetch(`https://upload.contentful.com/spaces/${space}/uploads`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/octet-stream' },
    body: bytes,
  })
  if (!antwort.ok) throw new CmaFehler(antwort.status, await antwort.text())
  return (await antwort.json()).sys.id
}

export const feld = (fields, name) => fields?.[name]?.[SPRACHE]
export const lokal = (wert) => ({ [SPRACHE]: wert })
export { SPRACHE }
