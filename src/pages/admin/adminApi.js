// Aufrufe an die eigenen Server-Functions; Fehlertexte kommen vom Server und sind für Menschen gedacht
async function anfrage(pfad, { body, ...optionen } = {}) {
  let antwort
  try {
    antwort = await fetch(pfad, {
      credentials: 'same-origin',
      ...optionen,
      headers: { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new Error('Keine Verbindung. Bitte Internet prüfen und erneut versuchen.')
  }
  const daten = await antwort.json().catch(() => null)
  if (!antwort.ok || !daten?.success) throw new Error(daten?.error || 'Etwas ist schiefgegangen.')
  return daten.data
}

export const holeSitzung = () => anfrage('/api/auth/me')
export const anmelden = (credential) => anfrage('/api/auth/login', { method: 'POST', body: { credential } })
export const abmelden = () => anfrage('/api/auth/logout', { method: 'POST' })

export const ladeAlben = () => anfrage('/api/alben')
export const ladeAlbum = (id) => anfrage(`/api/alben?id=${encodeURIComponent(id)}`)
export const neuesAlbum = (titel) => anfrage('/api/alben', { method: 'POST', body: { titel } })
export const beschreibeFoto = (album, foto, beschreibung) => anfrage('/api/foto', { method: 'PUT', body: { album, foto, beschreibung } })
export const entferneFoto = (album, foto) => anfrage('/api/foto', { method: 'DELETE', body: { album, foto } })

// XMLHttpRequest statt fetch, weil nur so der Upload-Fortschritt sichtbar wird
export function ladeFotoHoch(album, blob, { name, beschreibung }, beiFortschritt) {
  const p = new URLSearchParams({ album, name, beschreibung, einwilligung: 'ja' })
  return new Promise((ok, fehler) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `/api/foto?${p}`)
    xhr.setRequestHeader('content-type', blob.type)
    xhr.upload.onprogress = (e) => e.lengthComputable && beiFortschritt(e.loaded / e.total)
    xhr.onload = () => {
      let daten = null
      try { daten = JSON.parse(xhr.responseText); } catch { /* keine JSON-Antwort */ }
      if (xhr.status < 300 && daten?.success) ok(daten.data);
      else fehler(new Error(daten?.error || 'Hochladen fehlgeschlagen.'));
    }
    xhr.onerror = () => fehler(new Error('Keine Verbindung. Bitte erneut versuchen.'))
    xhr.send(blob)
  })
}
