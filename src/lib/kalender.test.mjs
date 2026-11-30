import assert from 'node:assert/strict'
import { terminAlsIcs, icsDateiname } from './kalender.js'

const jetzt = new Date('2026-11-30T10:00:00Z')
const tdot = terminAlsIcs({ datum: '2027-03-04', titel: 'Kleiner Tag der offenen Tür', zeit: '14:30–17:00', ort: 'Im Astrid Lindgren Zentrum' }, { jetzt })
assert.match(tdot, /^BEGIN:VCALENDAR\r\n/)
assert.match(tdot, /DTSTART:20270304T143000\r\n/)
assert.match(tdot, /DTEND:20270304T170000\r\n/)
assert.match(tdot, /LOCATION:Astrid Lindgren Zentrum\\, Breitenfurter Straße/)
assert.match(tdot, /DTSTAMP:20261130T100000Z/)
assert.ok(tdot.endsWith('END:VCALENDAR\r\n'))
assert.ok(tdot.split('\r\n').every((z) => z.length <= 75), 'keine Zeile über 75 Zeichen')

const zoom = terminAlsIcs({ datum: '2027-01-12', titel: 'Zoom-Info-Abend', zeit: null, ort: 'Online' }, { jetzt })
assert.match(zoom, /DTSTART;VALUE=DATE:20270112\r\n/, 'ohne Uhrzeit ganztägig')
assert.match(zoom, /DTEND;VALUE=DATE:20270113\r\n/)
assert.match(zoom, /LOCATION:Online/)

assert.match(terminAlsIcs({ datum: '2027-12-31', titel: 'Silvester', zeit: null }, { jetzt }), /DTEND;VALUE=DATE:20280101/, 'Jahreswechsel')
assert.match(terminAlsIcs({ datum: '2027-02-01', titel: 'Abend', zeit: 'ab 18.30 Uhr' }, { jetzt }), /DTSTART:20270201T183000\r\nDTEND:20270201T203000/, 'nur Beginn: 2 Stunden')
assert.match(terminAlsIcs({ datum: '2027-02-01', titel: 'A; B, C', zeit: '' }, { jetzt }), /SUMMARY:A\\; B\\, C/, 'Sonderzeichen maskiert')
assert.equal(icsDateiname({ datum: '2027-03-04', titel: 'Kleiner Tag der offenen Tür' }), '2027-03-04-kleiner-tag-der-offenen-tür.ics')
console.log('kalender: alle Tests bestanden')
