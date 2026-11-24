// Aufrufe an die eigenen Server-Functions; Fehlertexte kommen vom Server und sind für Menschen gedacht
async function anfrage(pfad, optionen = {}) {
  let antwort
  try {
    antwort = await fetch(pfad, {
      credentials: 'same-origin',
      ...optionen,
      headers: { 'content-type': 'application/json', ...optionen.headers },
    })
  } catch {
    throw new Error('Keine Verbindung. Bitte Internet prüfen und erneut versuchen.')
  }
  const daten = await antwort.json().catch(() => null)
  if (!antwort.ok || !daten?.success) throw new Error(daten?.error || 'Etwas ist schiefgegangen.')
  return daten.data
}

export const holeSitzung = () => anfrage('/api/auth/me')
export const anmelden = (credential) => anfrage('/api/auth/login', { method: 'POST', body: JSON.stringify({ credential }) })
export const abmelden = () => anfrage('/api/auth/logout', { method: 'POST' })
