import { Eingabefehler } from './eingabe.js'

// Besuchsstatistik über die Vercel Web Analytics REST API (nur für Admins, Token bleibt am Server).
const STANDARD_PROJEKT = 'prj_ie6VVTZ3NNAP07glbJhBPoCDcwjS'
const STANDARD_TEAM = 'team_FVSkndMLRtBi0z7sDmaMQF6i'
const ERLAUBTE_TAGE = new Set([7, 30])

const GERAETE = {
  desktop: 'Computer',
  mobile: 'Handy',
  tablet: 'Tablet',
}

// --- Reine Hilfen (getestet in statistik.test.mjs) ---

export function parseTage(wert) {
  const n = Number(wert)
  return ERLAUBTE_TAGE.has(n) ? n : 30
}

export function zeitraum(tage, jetzt = new Date()) {
  const bis = new Date(jetzt.getTime())
  const von = new Date(jetzt.getTime() - (tage - 1) * 24 * 3600 * 1000)
  return { since: von.toISOString().slice(0, 10), until: bis.toISOString().slice(0, 10) }
}

const zahl = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0)

export function extrahiereGesamt(antwort) {
  const quelle = Array.isArray(antwort?.data) ? antwort.data[0] : (antwort?.data || antwort || {})
  return {
    besucher: zahl(quelle.visitors ?? quelle.devices ?? 0),
    aufrufe: zahl(quelle.pageviews ?? quelle.pageViews ?? quelle.views ?? quelle.count ?? 0),
  }
}

export function extrahiereZeilen(antwort, feld, { standard = '', uebersetze = (v) => v } = {}) {
  const liste = Array.isArray(antwort?.data) ? antwort.data : Array.isArray(antwort) ? antwort : []
  return liste
    .map((zeile) => {
      const roh = zeile[feld] ?? zeile.timestamp ?? zeile.key ?? zeile.value ?? ''
      const text = String(roh || '').trim()
      return {
        name: text ? uebersetze(text) : standard,
        besucher: zahl(zeile.visitors ?? zeile.devices ?? 0),
        aufrufe: zahl(zeile.pageviews ?? zeile.pageViews ?? zeile.views ?? zeile.count ?? 0),
      }
    })
    .filter((z) => z.name && (z.aufrufe > 0 || z.besucher > 0))
}

export function baueStatistik({ tage, gesamt, verlauf, seiten, herkunft, geraete }) {
  const tagesListe = extrahiereZeilen(verlauf, 'timestamp')
    .map((z) => ({ tag: z.name.slice(0, 10), besucher: z.besucher, aufrufe: z.aufrufe }))
    .sort((a, b) => a.tag.localeCompare(b.tag))
  const summen = extrahiereGesamt(gesamt)
  // Fallback: falls count keine Besucher liefert, aus den Tageswerten summieren
  if (!summen.aufrufe && tagesListe.length) {
    summen.aufrufe = tagesListe.reduce((s, t) => s + t.aufrufe, 0)
  }
  const sortiereMitSonstigeUnten = (liste, sonstige) =>
    liste.sort((a, b) => (a.name === sonstige) - (b.name === sonstige) || b.aufrufe - a.aufrufe)
  return {
    eingerichtet: true,
    tage,
    ...summen,
    verlauf: tagesListe,
    seiten: sortiereMitSonstigeUnten(
      extrahiereZeilen(seiten, 'requestPath', { standard: '/', uebersetze: (v) => (v === 'Others' ? 'Weitere Seiten' : v) }),
      'Weitere Seiten'
    ),
    herkunft: sortiereMitSonstigeUnten(
      extrahiereZeilen(herkunft, 'referrerHostname', { standard: 'Direkt', uebersetze: (v) => (v === 'Others' ? 'Weitere' : v) }),
      'Weitere'
    ),
    geraete: extrahiereZeilen(geraete, 'deviceType', {
      standard: 'Unbekannt',
      uebersetze: (v) => GERAETE[v.toLowerCase()] || v,
    }).sort((a, b) => b.aufrufe - a.aufrufe),
  }
}

// --- Vercel API-Abruf ---

async function holeJson(url, token) {
  const antwort = await fetch(url, { headers: { authorization: `Bearer ${token}` } })
  const roh = await antwort.text()
  let daten = null
  try { daten = JSON.parse(roh) } catch { /* Klartext */ }
  return { ok: antwort.ok, status: antwort.status, daten, meldung: daten?.error?.message || daten?.message || roh.slice(0, 200) }
}

async function frageVercel(pfad, params, token) {
  const url = new URL(`https://api.vercel.com/v1/query/web-analytics/${pfad}`)
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '') url.searchParams.set(k, String(v))
  }
  const r = await holeJson(url, token)
  if (!r.ok) {
    if (r.status === 401 || r.status === 403) {
      throw new Eingabefehler(`Vercel-Zugriff abgelehnt (${r.status}): ${r.meldung}`)
    }
    throw new Eingabefehler(`Vercel Web Analytics (${r.status} bei ${pfad}): ${r.meldung}`)
  }
  return r.daten
}

// Hobby-/Privat-Konten erwarten oft keinen teamId-Parameter, Team-Konten dagegen schon: einmal prüfen, dann für alle Abfragen nutzen
async function findeBasis(projectId, teamId, spanne, token) {
  const varianten = process.env.VERCEL_TEAM_ID
    ? [{ projectId, teamId, ...spanne }]
    : [{ projectId, ...spanne }, { projectId, teamId, ...spanne }]
  let letzter = null
  for (const basis of varianten) {
    const url = new URL('https://api.vercel.com/v1/query/web-analytics/visits/count')
    for (const [k, v] of Object.entries(basis)) if (v) url.searchParams.set(k, String(v))
    const r = await holeJson(url, token)
    if (r.ok) return { basis, gesamt: r.daten }
    letzter = r
    if (r.status !== 404) break
  }
  // Hilfreiche Diagnose für Admins bei 404: erkennt, ob das Token das Projekt überhaupt sieht
  if (letzter?.status === 404) {
    const check = await holeJson(new URL(`https://api.vercel.com/v9/projects/${encodeURIComponent(projectId)}`), token)
    if (!check.ok) {
      throw new Eingabefehler(`VERCEL_API_TOKEN hat keinen Zugriff auf Projekt ${projectId} (${check.status}). Bitte Personal Access Token mit Scope „Full Account“ oder „jurgens-projects“ erstellen.`)
    }
  }
  throw new Eingabefehler(`Vercel Web Analytics (${letzter?.status || 500}): ${letzter?.meldung || 'Unbekannter Fehler'}`)
}

export async function ladeStatistik(request) {
  const token = (process.env.VERCEL_API_TOKEN || '').trim()
  const projectId = (process.env.VERCEL_PROJECT_ID || STANDARD_PROJEKT).trim()
  const teamId = (process.env.VERCEL_TEAM_ID || STANDARD_TEAM).trim()
  const tage = parseTage(new URL(request.url).searchParams.get('tage'))

  if (!token) return { eingerichtet: false, tage, projectId }

  const { basis, gesamt } = await findeBasis(projectId, teamId, zeitraum(tage), token)
  const [verlauf, seiten, herkunft, geraete] = await Promise.all([
    frageVercel('visits/aggregate', { ...basis, by: 'day', limit: 31 }, token),
    frageVercel('visits/aggregate', { ...basis, by: 'requestPath', limit: 15 }, token),
    frageVercel('visits/aggregate', { ...basis, by: 'referrerHostname', limit: 10 }, token),
    frageVercel('visits/aggregate', { ...basis, by: 'deviceType', limit: 5 }, token),
  ])

  return baueStatistik({ tage, gesamt, verlauf, seiten, herkunft, geraete })
}
