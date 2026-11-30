import { cma, lokal } from './cma.js'
import { Eingabefehler, istId, pruefeText } from './eingabe.js'
import { veroeffentliche, archiviereWennUnbenutzt, istEigenesFoto, PRAEFIX } from './assets.js'
import { listeEintraege, legeEintragAn, aendereEintrag, archiviereEintrag, holeEintrag, basis, feld } from './eintraege.js'
import { zuRichText, vonRichText } from './neuigkeiten.js'

const TYP = 'stellen'
const istEigenesPdf = (asset) => istEigenesFoto(asset, PRAEFIX.stelle, 'application/pdf')

export function pruefeStelle({ position, kurz, text, anhang }) {
  if (anhang && !istId(anhang)) throw new Eingabefehler('Ungültiger Anhang.')
  return {
    position: pruefeText(position, { min: 2, max: 120, name: 'eine Position' }),
    kurz: pruefeText(kurz, { min: 2, max: 300, name: 'eine Kurzbeschreibung' }),
    // Bei formatierter Beschreibung aus Contentful schickt die Oberfläche leeren Text; der Server behält dann die alte
    text: pruefeText(text, { max: 20000, name: 'Die Beschreibung' }),
    anhang: anhang || null,
  }
}

async function ladeAssets(ids) {
  if (!ids.length) return new Map()
  const daten = await cma(`/assets?sys.id[in]=${ids.join(',')}&limit=100`)
  return new Map(daten.items.map((a) => [a.sys.id, a]))
}

export function zuStelle(e, assets = new Map()) {
  const anhang = feld(e.fields, 'medien')?.sys.id || null
  const datei = feld(assets.get(anhang)?.fields, 'file')
  const text = vonRichText(feld(e.fields, 'beschreibungLang'))
  return {
    ...basis(e),
    position: feld(e.fields, 'position') || '',
    kurz: feld(e.fields, 'beschreibungKurz') || '',
    text: text.text,
    einfach: text.einfach && !text.fotoIds.length,
    anhang,
    anhangName: datei?.fileName || (anhang ? 'Anhang' : null),
    anhangUrl: datei?.url ? `https:${datei.url}` : null,
  }
}

const felder = (s, bisher = {}, textBehalten = false) => {
  const f = { ...bisher, position: lokal(s.position, bisher.position), beschreibungKurz: lokal(s.kurz, bisher.beschreibungKurz) }
  if (!textBehalten) f.beschreibungLang = lokal(zuRichText(s.text, []), bisher.beschreibungLang)
  if (s.anhang) f.medien = lokal({ sys: { type: 'Link', linkType: 'Asset', id: s.anhang } }, bisher.medien)
  else delete f.medien
  return f
}

async function pruefeAnhang(neu, bisher) {
  if (!neu || neu === bisher) return
  if (!istEigenesPdf((await ladeAssets([neu])).get(neu))) throw new Eingabefehler('Der Anhang ist ungültig. Bitte neu hochladen.')
}

async function raeumeAnhangAuf(id, ausser) {
  if (id && istEigenesPdf((await ladeAssets([id])).get(id))) await archiviereWennUnbenutzt(id, ausser)
}

export async function listeStellen() {
  const eintraege = await listeEintraege(TYP, '-sys.createdAt')
  const assets = await ladeAssets([...new Set(eintraege.map((e) => feld(e.fields, 'medien')?.sys.id).filter(Boolean))].slice(0, 100))
  return eintraege.map((e) => zuStelle(e, assets))
}

export async function legeStelleAn(s) {
  if (!s.text) throw new Eingabefehler('Bitte eine Beschreibung eingeben.')
  await pruefeAnhang(s.anhang)
  return { id: await legeEintragAn(TYP, felder(s), async () => s.anhang && veroeffentliche(s.anhang)) }
}

export async function aendereStelle(id, s) {
  const alt = zuStelle(await holeEintrag(TYP, id))
  if (alt.einfach && !s.text) throw new Eingabefehler('Bitte eine Beschreibung eingeben.')
  await pruefeAnhang(s.anhang, alt.anhang)
  await aendereEintrag(TYP, id, (bisher) => felder(s, bisher, !alt.einfach), async () => s.anhang && veroeffentliche(s.anhang))
  if (alt.anhang && alt.anhang !== s.anhang) await raeumeAnhangAuf(alt.anhang, id)
  return { id }
}

export async function entferneStelle(id) {
  const eintrag = await archiviereEintrag(TYP, id)
  await raeumeAnhangAuf(feld(eintrag.fields, 'medien')?.sys.id, id)
}
