import { lokal } from './cma.js'
import { Eingabefehler, pruefeText } from './eingabe.js'
import { listeEintraege, legeEintragAn, archiviereEintrag, basis, feld } from './eintraege.js'

const TYP = 'redakteur'
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export function pruefeZugang({ name, email }) {
  const e = typeof email === 'string' ? email.trim().toLowerCase() : ''
  if (!EMAIL.test(e) || e.length > 200) throw new Eingabefehler('Bitte eine gültige E-Mail-Adresse eingeben.')
  return { name: pruefeText(name, { min: 2, max: 120, name: 'einen Namen' }), email: e }
}

const zuZugang = (e) => ({ ...basis(e), name: feld(e.fields, 'name') || '', email: (feld(e.fields, 'email') || '').toLowerCase() })

export async function listeZugaenge() {
  const admins = (process.env.ADMIN_EMAILS || '').split(',').map((a) => a.trim().toLowerCase()).filter(Boolean)
  return { admins, lehrer: (await listeEintraege(TYP, 'fields.name')).map(zuZugang) }
}

export async function legeZugangAn(z) {
  const { lehrer } = await listeZugaenge()
  if (lehrer.some((x) => x.email === z.email)) throw new Eingabefehler('Diese Adresse ist schon freigegeben.')
  return { id: await legeEintragAn(TYP, { name: lokal(z.name), email: lokal(z.email) }) }
}

export const entferneZugang = async (id) => { await archiviereEintrag(TYP, id) }
