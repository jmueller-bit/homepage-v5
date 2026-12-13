import { cma, feld, lokal, CmaFehler } from './cma.js'
import { Eingabefehler, istId, pruefeText, pruefeBeschreibung } from './eingabe.js'
import { legeFotoAn, archiviereWennUnbenutzt, raeumeAuf } from './assets.js'

export { Eingabefehler, istId, pruefeBeschreibung }

// Reine Hilfen (getestet in alben.test.mjs)
export const pruefeTitel = (titel) => pruefeText(titel, { min: 2, max: 120, name: 'einen Titel' })

const link = (id) => ({ sys: { type: 'Link', linkType: 'Asset', id } })
export const mitFoto = (links = [], id) => (links.some((l) => l.sys.id === id) ? links : [...links, link(id)])
export const ohneFoto = (links = [], id) => links.filter((l) => l.sys.id !== id)

// Neue Reihenfolge: nur Fotos dieses Albums, jedes höchstens einmal. Nicht genannte (z. B. ohne Vorschau) bleiben hinten erhalten.
export function ordneLinks(links = [], ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > 500 || !ids.every(istId)) throw new Eingabefehler('Ungültige Reihenfolge.')
  if (new Set(ids).size !== ids.length) throw new Eingabefehler('Ein Foto steht doppelt in der Reihenfolge.')
  const vorhanden = new Map(links.map((l) => [l.sys.id, l]))
  if (!ids.every((id) => vorhanden.has(id))) throw new Eingabefehler('Ein Foto gehört nicht zu diesem Album. Bitte die Seite neu laden.')
  return [...ids.map((id) => vorhanden.get(id)), ...links.filter((l) => !ids.includes(l.sys.id))]
}

export function pruefeAlbenReihenfolge(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > 200 || !ids.every(istId) || new Set(ids).size !== ids.length) {
    throw new Eingabefehler('Ungültige Reihenfolge.')
  }
  return ids
}

const bildUrl = (asset) => {
  const url = feld(asset?.fields, 'file')?.url
  return url ? `https:${url}` : null
}

export function zuAlbum(eintrag, assets) {
  const links = feld(eintrag.fields, 'bild') || []
  return {
    id: eintrag.sys.id,
    titel: feld(eintrag.fields, 'titel') || '(ohne Titel)',
    veroeffentlicht: !!eintrag.sys.publishedVersion,
    fotos: links
      .map((l) => assets.get(l.sys.id))
      .filter(Boolean)
      .map((a) => ({ id: a.sys.id, url: bildUrl(a), beschreibung: feld(a.fields, 'description') || '' }))
      .filter((f) => f.url),
  }
}

// Contentful-Abläufe

async function ladeAssets(ids) {
  const karte = new Map()
  for (let i = 0; i < ids.length; i += 100) {
    const teil = ids.slice(i, i + 100)
    const daten = await cma(`/assets?sys.id[in]=${teil.join(',')}&limit=100`)
    daten.items.forEach((a) => karte.set(a.sys.id, a))
  }
  return karte
}

export async function listeAlben() {
  const daten = await cma('/entries?content_type=galleryImage&order=fields.reihenfolge,-sys.createdAt&limit=200&sys.archivedAt[exists]=false')
  const ids = [...new Set(daten.items.flatMap((e) => (feld(e.fields, 'bild') || []).map((l) => l.sys.id)))]
  const assets = await ladeAssets(ids)
  return daten.items.map((e) => zuAlbum(e, assets))
}

export async function holeAlbum(id) {
  const eintrag = await cma(`/entries/${id}`)
  if (eintrag.sys.contentType.sys.id !== 'galleryImage') throw new Eingabefehler('Album nicht gefunden.')
  const assets = await ladeAssets((feld(eintrag.fields, 'bild') || []).map((l) => l.sys.id))
  return zuAlbum(eintrag, assets)
}

// Neues Album bleibt Entwurf, bis das erste Foto drin ist (Contentful verlangt mindestens ein Bild)
export async function legeAlbumAn(titel) {
  const eintrag = await cma('/entries', {
    method: 'POST',
    kopf: { 'x-contentful-content-type': 'galleryImage' },
    body: { fields: { titel: lokal(titel), bild: lokal([]) } },
  })
  return zuAlbum(eintrag, new Map())
}

// shortcut: veröffentlicht den ganzen Eintrag, also auch fremde, noch unveröffentlichte Änderungen aus der
// Contentful-Oberfläche; unkritisch, solange Alben nur hier gepflegt werden. Sonst vor dem Speichern prüfen.
// Ändert die Fotoliste und veröffentlicht; bei gleichzeitigen Änderungen (409) neu laden und wiederholen
async function aendereFotos(albumId, aendern, versuche = 4) {
  for (let i = 0; ; i += 1) {
    const eintrag = await cma(`/entries/${albumId}`)
    if (eintrag.sys.contentType.sys.id !== 'galleryImage') throw new Eingabefehler('Album nicht gefunden.')
    const links = aendern(feld(eintrag.fields, 'bild') || [])
    try {
      const neu = await cma(`/entries/${albumId}`, {
        method: 'PUT',
        version: eintrag.sys.version,
        body: { fields: { ...eintrag.fields, bild: lokal(links) } },
      })
      if (links.length) await cma(`/entries/${albumId}/published`, { method: 'PUT', version: neu.sys.version })
      else if (neu.sys.publishedVersion) await cma(`/entries/${albumId}/published`, { method: 'DELETE' })
      return
    } catch (fehler) {
      if (!(fehler instanceof CmaFehler) || fehler.status !== 409 || i >= versuche) throw fehler
    }
  }
}

async function verlangeAlbum(albumId) {
  const eintrag = await cma(`/entries/${albumId}`)
  if (eintrag.sys.contentType.sys.id !== 'galleryImage' || eintrag.sys.archivedVersion) {
    throw new Eingabefehler('Album nicht gefunden.')
  }
}

export async function fuegeFotoHinzu(albumId, foto) {
  await verlangeAlbum(albumId)
  const neu = await legeFotoAn(foto, { veroeffentlichen: true })
  try {
    await aendereFotos(albumId, (links) => mitFoto(links, neu.id))
  } catch (e) {
    await raeumeAuf(neu.id) // ein Foto, das nicht im Album gelandet ist, darf nicht öffentlich herumliegen
    throw e
  }
  return neu
}

// Entfernen heißt: aus dem Album nehmen, Foto unveröffentlichen und archivieren (wiederherstellbar)
// Nur Fotos, die wirklich in diesem Album liegen – sonst könnte man fremde Bilder (z. B. Team) archivieren
async function verlangeFotoImAlbum(albumId, assetId) {
  await verlangeAlbum(albumId)
  const eintrag = await cma(`/entries/${albumId}`)
  const links = eintrag.sys.contentType.sys.id === 'galleryImage' ? feld(eintrag.fields, 'bild') || [] : []
  if (!links.some((l) => l.sys.id === assetId)) throw new Eingabefehler('Dieses Foto gehört nicht zu diesem Album.')
}

export async function entferneFoto(albumId, assetId) {
  await verlangeFotoImAlbum(albumId, assetId)
  await aendereFotos(albumId, (links) => ohneFoto(links, assetId))
  await archiviereWennUnbenutzt(assetId, albumId)
}

export async function beschreibeFoto(albumId, assetId, beschreibung) {
  await verlangeFotoImAlbum(albumId, assetId)
  const asset = await cma(`/assets/${assetId}`)
  const neu = await cma(`/assets/${assetId}`, {
    method: 'PUT',
    version: asset.sys.version,
    body: { fields: { ...asset.fields, description: lokal(beschreibung) } },
  })
  if (asset.sys.publishedVersion) await cma(`/assets/${assetId}/published`, { method: 'PUT', version: neu.sys.version })
}

export async function ordneFotos(albumId, ids) {
  await aendereFotos(albumId, (links) => ordneLinks(links, ids))
}

// Alben-Reihenfolge in der Galerie: Feld „reihenfolge“ = Position; Online-Alben werden neu veröffentlicht
export async function ordneAlben(ids) {
  for (const [i, id] of ids.entries()) {
    const eintrag = await cma(`/entries/${id}`)
    if (eintrag.sys.contentType.sys.id !== 'galleryImage' || eintrag.sys.archivedVersion) throw new Eingabefehler('Album nicht gefunden.')
    if (feld(eintrag.fields, 'reihenfolge') === i + 1) continue
    const neu = await cma(`/entries/${id}`, {
      method: 'PUT',
      version: eintrag.sys.version,
      body: { fields: { ...eintrag.fields, reihenfolge: lokal(i + 1, eintrag.fields.reihenfolge) } },
    })
    if (eintrag.sys.publishedVersion) await cma(`/entries/${id}/published`, { method: 'PUT', version: neu.sys.version })
  }
}
