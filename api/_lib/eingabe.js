// Prüfungen an der Vertrauensgrenze, gemeinsam für alle Verwaltungs-Routen
export class Eingabefehler extends Error {}

const ID = /^[A-Za-z0-9_-]{1,64}$/
export const istId = (x) => typeof x === 'string' && ID.test(x)

export function pruefeText(text, { min = 0, max, name }) {
  const t = typeof text === 'string' ? text.trim() : ''
  if (t.length < min || t.length > max) {
    throw new Eingabefehler(min ? `Bitte ${name} mit ${min} bis ${max} Zeichen eingeben.` : `${name} darf höchstens ${max} Zeichen haben.`)
  }
  return t
}

export const pruefeBeschreibung = (text) => pruefeText(text, { max: 300, name: 'Die Bildbeschreibung' })
