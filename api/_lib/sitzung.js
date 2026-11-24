import { SignJWT, jwtVerify, createRemoteJWKSet } from 'jose'
import { aktuelleRolle } from './redakteure.js'

// Sitzung als signiertes JWT in einem HttpOnly-Cookie; nichts davon ist im Browser-Skript lesbar
export const COOKIE = 'alz_sitzung'
const DAUER_S = 8 * 60 * 60
const GOOGLE_JWKS = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))

function schluessel() {
  const s = process.env.SESSION_SECRET
  if (!s || s.length < 32) throw new Error('SESSION_SECRET fehlt oder ist kürzer als 32 Zeichen')
  return new TextEncoder().encode(s)
}

export function googleClientId() {
  const id = process.env.VITE_GOOGLE_CLIENT_ID
  if (!id) throw new Error('VITE_GOOGLE_CLIENT_ID fehlt')
  return id
}

// Prüft das ID-Token von „Mit Google anmelden“: Signatur, Aussteller, Empfänger, bestätigte E-Mail
export async function pruefeGoogleToken(credential) {
  const { payload } = await jwtVerify(credential, GOOGLE_JWKS, {
    issuer: ['https://accounts.google.com', 'accounts.google.com'],
    audience: googleClientId(),
  })
  if (!payload.email || payload.email_verified !== true) throw new Error('E-Mail nicht bestätigt')
  return { email: payload.email.toLowerCase(), name: payload.name || payload.email }
}

export function erstelleSitzung({ email, name, rolle }) {
  return new SignJWT({ name, rolle })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(email)
    .setIssuedAt()
    .setExpirationTime(`${DAUER_S}s`)
    .sign(schluessel())
}

export async function pruefeSitzung(token) {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, schluessel(), { algorithms: ['HS256'] })
    return { email: payload.sub, name: payload.name, rolle: payload.rolle }
  } catch {
    return null
  }
}

export function leseCookie(request, name = COOKIE) {
  const kopf = request.headers.get('cookie') || ''
  const treffer = kopf.split(/;\s*/).find((c) => c.startsWith(`${name}=`))
  if (!treffer) return null
  try {
    return decodeURIComponent(treffer.slice(name.length + 1))
  } catch {
    return null
  }
}

export function sitzungsCookie(token, request) {
  const lokal = new URL(request.url).hostname === 'localhost'
  const maxAge = token ? DAUER_S : 0
  return `${COOKIE}=${token || ''}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${lokal ? '' : '; Secure'}`
}

// Schreibende Anfragen nur von der eigenen Seite (zusätzlich zu SameSite gegen CSRF)
export function gleicheHerkunft(request) {
  const origin = request.headers.get('origin')
  return !!origin && origin === new URL(request.url).origin
}

export function json(daten, status = 200, kopf = {}) {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...kopf },
  })
}

// Für alle Admin-Routen: liefert die Sitzung oder eine fertige Fehlerantwort.
// Die Rolle wird jedes Mal neu nachgeschlagen, damit ein entzogener Zugang sofort wirkt.
export async function verlangeSitzung(request, rollen = ['lehrer', 'admin'], rolleNachschlagen = aktuelleRolle) {
  const sitzung = await pruefeSitzung(leseCookie(request))
  if (!sitzung) return { fehler: json({ success: false, error: 'Nicht angemeldet' }, 401) }
  const rolle = await rolleNachschlagen(sitzung.email)
  if (!rolle || !rollen.includes(rolle)) return { fehler: json({ success: false, error: 'Keine Berechtigung' }, 403) }
  return { sitzung: { ...sitzung, rolle } }
}
