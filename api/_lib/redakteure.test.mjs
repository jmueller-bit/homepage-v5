import assert from 'node:assert/strict'
import { rolleFuer } from './redakteure.js'

const pub = { publishedVersion: 2 }
const eintraege = [
  { sys: pub, fields: { email: { de: 'Lehrerin@Schule.at' } } },
  { sys: pub, fields: { email: { de: 'chef@schule.at' }, rolle: { de: 'admin' } } },
  { sys: {}, fields: { email: { de: 'entwurf@schule.at' } } },
  { sys: { publishedVersion: 3, archivedVersion: 4 }, fields: { email: { de: 'archiv@schule.at' } } },
]

assert.equal(rolleFuer('a@b.at', { adminEmails: ' a@b.at , c@d.at' }), 'admin')
assert.equal(rolleFuer('lehrerin@schule.at', { eintraege }), 'lehrer')
assert.equal(rolleFuer('chef@schule.at', { eintraege }), 'lehrer', 'Admin nie aus Contentful')
assert.equal(rolleFuer('entwurf@schule.at', { eintraege }), null, 'Entwürfe geben keinen Zugang')
assert.equal(rolleFuer('archiv@schule.at', { eintraege }), null, 'archivierte geben keinen Zugang')
assert.equal(rolleFuer('fremd@gmail.com', { adminEmails: 'a@b.at', eintraege }), null)
assert.equal(rolleFuer('', { adminEmails: '' }), null, 'leere Adresse nie zulassen')
assert.equal(rolleFuer('x@y.at', { adminEmails: ',,' }), null)
console.log('redakteure: alle Tests bestanden')
