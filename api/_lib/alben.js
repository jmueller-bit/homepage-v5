import { cma, hochladen, feld, lokal, SPRACHE, CmaFehler } from './cma.js'

// Reine Hilfen (getestet in alben.test.mjs)
const ID = /^[A-Za-z0-9_-]{1,64}$/
export const istId = (x) => typeof x === 'string' && ID.test(x)

export function pruefeTitel(titel) {
  const t = typeof titel === 'string' ? titel.trim() : ''
  if (t.length < 2 || t.length > 120) throw new Eingabefehler('Bitte einen Titel mit 2 bis 120 Zeichen eingeben.')
  return t
}

export function pruefeBeschreibung(text) {
  const t = typeof text === 'string' ? text.trim() : ''
  if (t.length > 300) throw new Eingabefehler('Die Bildbeschreibung darf höchstens 300 Zeichen haben.')
  return t
}

export class Eingabefehler extends Error {}

const link = (id) => ({ sys: { type: 'Link', linkType: 'Asset', id } })
export const mitFoto = (links = [], id) => (links.some((l) => l.sys.id === id) ? links : [...links, link(id)])
export const ohneFoto = (links = [], id) => links.filter((l) => l.sys.id !== id)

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
  const daten = await cma('/entries?content_type=galleryImage&order=-sys.createdAt&limit=200&sys.archivedAt[exists]=false')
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

async function warteAufVerarbeitung(assetId) {
  for (let i = 0; i < 20; i += 1) {
    const asset = await cma(`/assets/${assetId}`)
    if (feld(asset.fields, 'file')?.url) return asset
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error('Contentful hat das Foto nicht rechtzeitig verarbeitet')
}

async function verlangeAlbum(albumId) {
  const eintrag = await cma(`/entries/${albumId}`)
  if (eintrag.sys.contentType.sys.id !== 'galleryImage' || eintrag.sys.archivedVersion) {
    throw new Eingabefehler('Album nicht gefunden.')
  }
}

// Ein Foto, das nicht im Album gelandet ist, darf nicht öffentlich herumliegen
async function raeumeAuf(assetId) {
  try {
    const asset = await cma(`/assets/${assetId}`)
    let version = asset.sys.version
    if (asset.sys.publishedVersion) version = (await cma(`/assets/${assetId}/published`, { method: 'DELETE' })).sys.version
    await cma(`/assets/${assetId}/archived`, { method: 'PUT', version })
  } catch (e) {
    console.error(`Aufräumen von Foto ${assetId} fehlgeschlagen:`, e)
  }
}

export async function fuegeFotoHinzu(albumId, { bytes, typ, dateiname, beschreibung, titel }) {
  await verlangeAlbum(albumId)
  const uploadId = await hochladen(bytes)
  const asset = await cma('/assets', {
    method: 'POST',
    body: {
      fields: {
        title: lokal(titel),
        description: lokal(beschreibung),
        file: lokal({
          contentType: typ,
          fileName: dateiname,
          uploadFrom: { sys: { type: 'Link', linkType: 'Upload', id: uploadId } },
        }),
      },
    },
  })
  let fertig
  try {
    await cma(`/assets/${asset.sys.id}/files/${SPRACHE}/process`, { method: 'PUT', version: asset.sys.version })
    fertig = await warteAufVerarbeitung(asset.sys.id)
    await cma(`/assets/${asset.sys.id}/published`, { method: 'PUT', version: fertig.sys.version })
    await aendereFotos(albumId, (links) => mitFoto(links, asset.sys.id))
  } catch (e) {
    await raeumeAuf(asset.sys.id)
    throw e
  }
  return { id: asset.sys.id, url: `https:${feld(fertig.fields, 'file').url}`, beschreibung }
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
  const asset = await cma(`/assets/${assetId}`)
  let version = asset.sys.version
  if (asset.sys.publishedVersion) version = (await cma(`/assets/${assetId}/published`, { method: 'DELETE' })).sys.version
  await cma(`/assets/${assetId}/archived`, { method: 'PUT', version })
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
