// Termin als Kalender-Datei (iCalendar, RFC 5545) – entsteht im Browser, kein Server nötig

const esc = (t = '') => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
const kompakt = (iso) => iso.replace(/-/g, '')
const stunde = (hhmm) => hhmm.replace(':', '') + '00'

// „14:30–17:00“ oder „14:30 - 17:00“ → Beginn/Ende; „ab 18 Uhr“ o. Ä. → nur Beginn; sonst ganztägig
function zeiten(zeit) {
  const z = String(zeit || '').match(/(\d{1,2})[:.](\d{2})(?:\s*(?:–|-|bis)\s*(\d{1,2})[:.](\d{2}))?/)
  if (!z) return null
  const pad = (h) => h.padStart(2, '0')
  const beginn = `${pad(z[1])}:${z[2]}`
  const ende = z[3] ? `${pad(z[3])}:${z[4]}` : `${String(Math.min(Number(z[1]) + 2, 23)).padStart(2, '0')}:${z[2]}` // ohne Ende: 2 Stunden
  return { beginn, ende }
}

const tagDanach = (iso) => {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}

// Zeilen über 75 Zeichen umbrechen (Pflicht laut Standard)
const falten = (zeile) => zeile.match(/.{1,74}/g).join('\r\n ')

export function terminAlsIcs(termin, { jetzt = new Date(), ort = 'Astrid Lindgren Zentrum, Breitenfurter Straße 401-413/1/R02, 1230 Wien' } = {}) {
  const z = zeiten(termin.zeit)
  // Ortszeit ohne Zeitzone („floating“): passt für Gäste in Wien, ohne VTIMEZONE-Block
  const wann = z
    ? [`DTSTART:${kompakt(termin.datum)}T${stunde(z.beginn)}`, `DTEND:${kompakt(termin.datum)}T${stunde(z.ende)}`]
    : [`DTSTART;VALUE=DATE:${kompakt(termin.datum)}`, `DTEND;VALUE=DATE:${kompakt(tagDanach(termin.datum))}`]
  const imZentrum = !termin.ort || /lindgren zentrum/i.test(termin.ort)
  const zeilen = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Astrid Lindgren Zentrum//Website//DE',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${kompakt(termin.datum)}-${esc(termin.titel).replace(/[^\w]+/g, '-').toLowerCase()}@astrid-lindgren-zentrum.at`,
    `DTSTAMP:${jetzt.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    ...wann,
    `SUMMARY:${esc(termin.titel)}`,
    `LOCATION:${esc(imZentrum ? ort : termin.ort)}`,
    `DESCRIPTION:${esc('Anmeldung und Fragen: 01 887 40 53, office@astrid-lindgren-zentrum.at')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return zeilen.map(falten).join('\r\n') + '\r\n'
}

export const icsDateiname = (termin) => `${termin.datum}-${termin.titel.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '')}.ics`
