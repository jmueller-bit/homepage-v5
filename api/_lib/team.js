import { cma, lokal } from './cma.js'
import { Eingabefehler, istId, pruefeText } from './eingabe.js'
import { veroeffentliche, archiviereWennUnbenutzt, istEigenesFoto, PRAEFIX } from './assets.js'
import { listeEintraege, legeEintragAn, aendereEintrag, archiviereEintrag, holeEintrag, basis, feld } from './eintraege.js'
import { zuRichText, vonRichText } from './neuigkeiten.js'

const TYP = 'teamMitglied'

export function pruefePerson({ name, funktion, beschreibung, foto, reihenfolge }) {
  if (foto !== null && foto !== undefined && !istId(foto)) throw new Eingabefehler('Ungültiges Foto.')
  const r = reihenfolge === '' || reihenfolge === null || reihenfolge === undefined ? null : Number(reihenfolge)
  if (r !== null && (!Number.isInteger(r) || r < 0 || r > 999)) throw new Eingabefehler('Reihenfolge: bitte eine ganze Zahl von 0 bis 999.')
  return {
    name: pruefeText(name, { min: 2, max: 120, name: 'einen Namen' }),
    funktion: pruefeText(funktion, { min: 2, max: 200, name: 'eine Funktion' }),
    beschreibung: pruefeText(beschreibung, { max: 5000, name: 'Die Beschreibung' }),
    foto: foto || null,
    reihenfolge: r,
  }
}

async function ladeAssets(ids) {
  if (!ids.length) return new Map()
  const daten = await cma(`/assets?sys.id[in]=${ids.join(',')}&limit=100`)
  return new Map(daten.items.map((a) => [a.sys.id, a]))
}

export function zuPerson(e, assets = new Map()) {
  const fotoId = feld(e.fields, 'foto')?.sys.id || null
  const url = feld(assets.get(fotoId)?.fields, 'file')?.url
  const text = vonRichText(feld(e.fields, 'beschreibung'))
  return {
    ...basis(e),
    name: feld(e.fields, 'name') || '',
    funktion: feld(e.fields, 'funktion') || '',
    beschreibung: text.text,
    einfach: text.einfach && !text.fotoIds.length,
    foto: fotoId,
    fotoUrl: url ? `https:${url}` : null,
    reihenfolge: feld(e.fields, 'reihenfolge') ?? null,
  }
}

const felder = (p, bisher = {}) => {
  const f = { ...bisher, name: lokal(p.name, bisher.name), funktion: lokal(p.funktion, bisher.funktion) }
  if (p.beschreibung) f.beschreibung = lokal(zuRichText(p.beschreibung, []), bisher.beschreibung)
  else delete f.beschreibung
  if (p.foto) f.foto = lokal({ sys: { type: 'Link', linkType: 'Asset', id: p.foto } }, bisher.foto)
  else delete f.foto
  if (p.reihenfolge !== null) f.reihenfolge = lokal(p.reihenfolge, bisher.reihenfolge)
  else delete f.reihenfolge
  return f
}

// Neues Porträt nur, wenn es hier als Team-Foto hochgeladen wurde
async function pruefeFoto(neu, bisher) {
  if (!neu || neu === bisher) return
  const assets = await ladeAssets([neu])
  if (!istEigenesFoto(assets.get(neu), PRAEFIX.team)) throw new Eingabefehler('Das Foto ist ungültig. Bitte neu hochladen.')
}

async function raeumeFotoAuf(fotoId, ausser) {
  if (!fotoId) return
  const assets = await ladeAssets([fotoId])
  if (istEigenesFoto(assets.get(fotoId), PRAEFIX.team)) await archiviereWennUnbenutzt(fotoId, ausser)
}

export async function listeTeam() {
  const eintraege = await listeEintraege(TYP, 'fields.reihenfolge,fields.name')
  const assets = await ladeAssets([...new Set(eintraege.map((e) => feld(e.fields, 'foto')?.sys.id).filter(Boolean))].slice(0, 100))
  return eintraege.map((e) => zuPerson(e, assets))
}

export async function legePersonAn(p) {
  await pruefeFoto(p.foto)
  return { id: await legeEintragAn(TYP, felder(p), async () => p.foto && veroeffentliche(p.foto)) }
}

export async function aenderePerson(id, p) {
  const eintrag = await holeEintrag(TYP, id)
  const alt = zuPerson(eintrag)
  // Eine formatierte Beschreibung aus Contentful bleibt, wie sie ist (die Eingabe dafür wird ignoriert)
  await pruefeFoto(p.foto, alt.foto)
  await aendereEintrag(TYP, id, (bisher) => {
    const f = felder(p, bisher)
    if (!alt.einfach) f.beschreibung = bisher.beschreibung
    return f
  }, async () => p.foto && veroeffentliche(p.foto))
  if (alt.foto && alt.foto !== p.foto) await raeumeFotoAuf(alt.foto, id)
  return { id }
}

export async function entfernePerson(id) {
  const eintrag = await archiviereEintrag(TYP, id)
  await raeumeFotoAuf(feld(eintrag.fields, 'foto')?.sys.id, id)
}
