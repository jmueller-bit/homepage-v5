import assert from 'node:assert/strict'
import { parseTage, zeitraum, extrahiereGesamt, extrahiereZeilen, baueStatistik } from './statistik.js'

assert.equal(parseTage('7'), 7)
assert.equal(parseTage('30'), 30)
assert.equal(parseTage('999'), 30, 'ungültiger Zeitraum fällt auf 30 zurück')
assert.equal(parseTage(null), 30)

const z = zeitraum(7, new Date('2026-12-13T12:00:00Z'))
assert.equal(z.since, '2026-12-07')
assert.equal(z.until, '2026-12-13')

assert.deepEqual(extrahiereGesamt({ data: { visitors: 42, pageviews: 120 } }), { besucher: 42, aufrufe: 120 })
assert.deepEqual(extrahiereGesamt({ data: [{ devices: 10, pageViews: 25 }] }), { besucher: 10, aufrufe: 25 })

assert.deepEqual(
  extrahiereZeilen({ data: [{ referrerHostname: '', pageviews: 9, visitors: 5 }, { referrerHostname: 'google.com', pageviews: 20, visitors: 12 }] }, 'referrerHostname', { standard: 'Direkt' }),
  [{ name: 'Direkt', besucher: 5, aufrufe: 9 }, { name: 'google.com', besucher: 12, aufrufe: 20 }]
)

const out = baueStatistik({
  tage: 7,
  gesamt: { data: { visitors: 50, pageviews: 140 } },
  verlauf: { data: [{ timestamp: '2026-12-12T00:00:00Z', visitors: 20, pageviews: 55 }, { timestamp: '2026-12-11T00:00:00Z', visitors: 30, pageviews: 85 }] },
  seiten: { data: [{ requestPath: 'Others', visitors: 25, pageviews: 99 }, { requestPath: '/termine', visitors: 15, pageviews: 30 }, { requestPath: '/', visitors: 40, pageviews: 90 }] },
  herkunft: { data: [{ referrerHostname: '', visitors: 30, pageviews: 70 }] },
  geraete: { data: [{ deviceType: 'mobile', visitors: 35, pageviews: 95 }, { deviceType: 'desktop', visitors: 15, pageviews: 45 }] },
})
assert.equal(out.eingerichtet, true)
assert.equal(out.besucher, 50)
assert.equal(out.aufrufe, 140)
assert.deepEqual(out.verlauf.map((t) => t.tag), ['2026-12-11', '2026-12-12'], 'chronologisch sortiert')
assert.deepEqual(out.seiten.map((s) => s.name), ['/', '/termine', 'Weitere Seiten'], 'Weitere Seiten ganz unten')
assert.equal(out.herkunft[0].name, 'Direkt')
assert.deepEqual(out.geraete.map((g) => g.name), ['Handy', 'Computer'])

console.log('statistik: alle Tests bestanden')
