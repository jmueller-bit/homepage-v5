import assert from 'node:assert/strict'
import { mitWiederholung } from './cma.js'

const antwort = (status, reset) => new Response(null, { status, headers: reset ? { 'x-contentful-ratelimit-reset': String(reset) } : {} })
const gewartet = []
const warte = async (ms) => { gewartet.push(Math.round(ms / 1000)) }

let n = 0
const r = await mitWiederholung(async () => (++n < 3 ? antwort(429, 2) : antwort(200)), warte)
assert.equal(r.status, 200)
assert.equal(n, 3, 'zweimal 429, dann Erfolg')
assert.deepEqual(gewartet, [2, 2], 'wartet so lange wie der Header sagt')

gewartet.length = 0; n = 0
const immer = await mitWiederholung(async () => { n++; return antwort(429) }, warte)
assert.equal(immer.status, 429, 'gibt nach den Versuchen auf und meldet den Fehler')
assert.equal(n, 5)
assert.deepEqual(gewartet, [1, 2, 4, 8], 'ohne Header: steigende Pausen')

gewartet.length = 0
await mitWiederholung(async () => (gewartet.length ? antwort(200) : antwort(429, 60)), warte)
assert.deepEqual(gewartet, [10], 'höchstens 10 s je Pause')

n = 0
await mitWiederholung(async () => { n++; return antwort(500) }, warte)
assert.equal(n, 1, 'andere Fehler nicht wiederholen')
console.log('cma: alle Tests bestanden')
