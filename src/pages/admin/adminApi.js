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

export const holeSitzung = () => anfrage('/api/auth')
export const anmelden = (credential) => anfrage('/api/auth?aktion=login', { method: 'POST', body: { credential } })
export const abmelden = () => anfrage('/api/auth?aktion=logout', { method: 'POST' })

export const ladeAlben = () => anfrage('/api/alben')
export const ladeAlbum = (id) => anfrage(`/api/alben?id=${encodeURIComponent(id)}`)
export const neuesAlbum = (titel) => anfrage('/api/alben', { method: 'POST', body: { titel } })
export const beschreibeFoto = (album, foto, beschreibung) => anfrage('/api/foto', { method: 'PUT', body: { album, foto, beschreibung } })
export const ordneFotos = (album, reihenfolge) => anfrage('/api/foto', { method: 'PUT', body: { album, reihenfolge } })
export const ordneAlben = (reihenfolge) => anfrage('/api/alben', { method: 'PUT', body: { reihenfolge } })
export const entferneFoto = (album, foto) => anfrage('/api/foto', { method: 'DELETE', body: { album, foto } })

export const ladeBeitraege = () => anfrage('/api/neuigkeiten')
export const ladeBeitrag = (id) => anfrage(`/api/neuigkeiten?id=${encodeURIComponent(id)}`)
export const speichereBeitrag = (beitrag) => anfrage('/api/neuigkeiten', { method: beitrag.id ? 'PUT' : 'POST', body: beitrag })
export const entferneBeitrag = (id) => anfrage('/api/neuigkeiten', { method: 'DELETE', body: { id } })

export const ladeProtokoll = () => anfrage('/api/zugaenge?ansicht=protokoll')
export const ladeStatistik = (tage = 30) => anfrage(`/api/zugaenge?ansicht=statistik&tage=${tage}`)

// Einfache Eintragsarten: termine, team, zugaenge
export const ladeListe = (art) => anfrage(`/api/${art}`)
export const speichere = (art, daten) => anfrage(`/api/${art}`, { method: daten.id ? 'PUT' : 'POST', body: daten })
export const entferne = (art, id) => anfrage(`/api/${art}`, { method: 'DELETE', body: { id } })

// Foto ins Album (sofort online) bzw. für einen Beitrag (online erst mit dem Speichern des Beitrags)
export const fotoInsAlbum = (album) => (blob, name, beiFortschritt) => sendeFoto('/api/foto', { album, name }, blob, beiFortschritt)
export const fotoFuerBeitrag = (blob, name, beiFortschritt) => sendeFoto('/api/datei', { name, zweck: 'neuigkeit' }, blob, beiFortschritt)
export const pdfFuerStelle = (blob, name, beiFortschritt) => sendeFoto('/api/datei', { name, zweck: 'stelle' }, blob, beiFortschritt)
export const fotoFuerTeam = (blob, name, beiFortschritt) => sendeFoto('/api/datei', { name, zweck: 'team' }, blob, beiFortschritt)

// XMLHttpRequest statt fetch, weil nur so der Upload-Fortschritt sichtbar wird
function sendeFoto(pfad, angaben, blob, beiFortschritt) {
  const p = new URLSearchParams({ ...angaben, beschreibung: '', einwilligung: 'ja' })
  return new Promise((ok, fehler) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${pfad}?${p}`)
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
