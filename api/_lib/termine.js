import { lokal } from './cma.js'
import { Eingabefehler, pruefeText } from './eingabe.js'
import { listeEintraege, legeEintragAn, aendereEintrag, archiviereEintrag, basis, feld } from './eintraege.js'

const TYP = 'termin'
const DATUM = /^\d{4}-\d{2}-\d{2}$/

export function pruefeTermin({ titel, datum, uhrzeit, ort }) {
  if (typeof datum !== 'string' || !DATUM.test(datum) || Number.isNaN(Date.parse(datum))) throw new Eingabefehler('Bitte ein gültiges Datum wählen.')
  return {
    titel: pruefeText(titel, { min: 2, max: 120, name: 'einen Titel' }),
    datum,
    uhrzeit: pruefeText(uhrzeit, { max: 40, name: 'Die Uhrzeit' }),
    ort: pruefeText(ort, { max: 80, name: 'Der Ort' }),
  }
}

export const zuTermin = (e) => ({
  ...basis(e),
  titel: feld(e.fields, 'titel') || '',
  datum: feld(e.fields, 'datum')?.slice(0, 10) || '',
  uhrzeit: feld(e.fields, 'uhrzeit') || '',
  ort: feld(e.fields, 'ort') || '',
})

// Leere Felder entfernen statt leerer Text (die Website setzt dann „Im Astrid Lindgren Zentrum“)
const felder = (t, bisher = {}) => {
  const f = { ...bisher, titel: lokal(t.titel, bisher.titel), datum: lokal(t.datum, bisher.datum) }
  for (const k of ['uhrzeit', 'ort']) {
    if (t[k]) f[k] = lokal(t[k], bisher[k])
    else delete f[k]
  }
  return f
}

export const listeTermine = async () => (await listeEintraege(TYP, 'fields.datum')).map(zuTermin)
export const legeTerminAn = async (t) => ({ id: await legeEintragAn(TYP, felder(t)) })
export const aendereTermin = async (id, t) => { await aendereEintrag(TYP, id, (bisher) => felder(t, bisher)); return { id } }
export const entferneTermin = async (id) => { await archiviereEintrag(TYP, id) }
