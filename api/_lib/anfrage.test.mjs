import assert from 'node:assert/strict'
import { pruefeAnfrage, mailText, zuVieleAnfragen } from './anfrage.js'
import { Eingabefehler } from './eingabe.js'

const jetzt = 1_800_000_000_000
const gut = { name: 'Eva Muster', email: 'eva@example.org', telefon: '', kind: '6 Jahre', nachricht: 'Hallo', website: '', verstrichen: 20_000 }

assert.deepEqual(pruefeAnfrage(gut, jetzt), { name: 'Eva Muster', email: 'eva@example.org', telefon: '', kind: '6 Jahre', nachricht: 'Hallo' })
assert.ok(pruefeAnfrage({ ...gut, verstrichen: 48 * 3600_000 }, jetzt), 'Tab über Nacht offen bleibt gültig')
assert.ok(pruefeAnfrage({ ...gut, verstrichen: undefined, gestartet: jetzt - 20_000 }, jetzt), 'alte Formular-Version mit gestartet')
assert.equal(pruefeAnfrage({ ...gut, website: 'spam.example' }, jetzt), null, 'Honigtopf ausgefüllt')
assert.equal(pruefeAnfrage({ ...gut, verstrichen: 1000 }, jetzt), null, 'zu schnell abgeschickt')
assert.equal(pruefeAnfrage({ ...gut, verstrichen: undefined, gestartet: undefined }, jetzt), null, 'ohne Zeitangabe')
assert.throws(() => pruefeAnfrage({ ...gut, email: 'kein-at' }, jetzt), Eingabefehler)
assert.throws(() => pruefeAnfrage({ ...gut, name: 'E' }, jetzt), Eingabefehler)
assert.throws(() => pruefeAnfrage({ ...gut, nachricht: 'x'.repeat(2001) }, jetzt), Eingabefehler)
assert.equal(pruefeAnfrage({ ...gut, name: 'Eva\r\nBcc: x@y.at' }, jetzt).name, 'Eva Bcc: x@y.at', 'kein Zeilenumbruch im Betreff')

const text = mailText(pruefeAnfrage(gut, jetzt))
assert.match(text, /Name: Eva Muster/)
assert.match(text, /Telefon: –/)

for (let i = 0; i < 5; i++) assert.equal(zuVieleAnfragen('1.2.3.4', jetzt + i), false)
assert.equal(zuVieleAnfragen('1.2.3.4', jetzt + 10), true, 'sechste Anfrage in der Stunde gesperrt')
assert.equal(zuVieleAnfragen('5.6.7.8', jetzt), false, 'andere Adresse unabhängig')
assert.equal(zuVieleAnfragen('1.2.3.4', jetzt + 3600_001), false, 'nach einer Stunde wieder frei')
console.log('anfrage: alle Tests bestanden')
