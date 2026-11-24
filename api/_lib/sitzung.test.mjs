import assert from 'node:assert/strict'
process.env.SESSION_SECRET = 'x'.repeat(40)
const { erstelleSitzung, pruefeSitzung, leseCookie, sitzungsCookie, gleicheHerkunft, verlangeSitzung } = await import('./sitzung.js')

const token = await erstelleSitzung({ email: 'a@b.at', name: 'A', rolle: 'lehrer' })
assert.deepEqual(await pruefeSitzung(token), { email: 'a@b.at', name: 'A', rolle: 'lehrer' })
assert.equal(await pruefeSitzung(token.slice(0, -2) + 'xx'), null, 'manipuliertes Token abgelehnt')
assert.equal(await pruefeSitzung(null), null)

const req = (url, kopf = {}) => new Request(url, { headers: kopf })
assert.equal(leseCookie(req('https://x.at/', { cookie: `foo=1; alz_sitzung=${token}` })), token)
assert.match(sitzungsCookie(token, req('https://x.at/')), /HttpOnly; SameSite=Lax; Max-Age=28800; Secure$/)
assert.doesNotMatch(sitzungsCookie(token, req('http://localhost:5173/')), /Secure/)
assert.match(sitzungsCookie(null, req('https://x.at/')), /Max-Age=0/)
assert.equal(gleicheHerkunft(req('https://x.at/api', { origin: 'https://x.at' })), true)
assert.equal(gleicheHerkunft(req('https://x.at/api', { origin: 'https://boese.at' })), false)
assert.equal(gleicheHerkunft(req('https://x.at/api')), false)

const mit = (t) => req('https://x.at/api', { cookie: `alz_sitzung=${t}` })
const als = (r) => async () => r
assert.equal((await verlangeSitzung(mit(token), undefined, als('lehrer'))).sitzung.rolle, 'lehrer')
assert.equal((await verlangeSitzung(mit(token), ['admin'], als('lehrer'))).fehler.status, 403)
assert.equal((await verlangeSitzung(mit(token), undefined, als(null))).fehler.status, 403, 'entzogener Zugang wirkt sofort')
assert.equal((await verlangeSitzung(req('https://x.at/api'), undefined, als('admin'))).fehler.status, 401)
assert.equal(leseCookie(req('https://x.at/', { cookie: 'alz_sitzung=%E0' })), null, 'kaputtes Cookie wirft nicht')
console.log('sitzung: alle Tests bestanden')
