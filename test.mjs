import assert from 'node:assert/strict'
import { next } from './next.mjs'
assert.equal(next(['08:00', '09:00'], '08:30'), '09:00')
assert.equal(next(['08:00', '09:00'], '23:00'), '08:00')
console.log('ok')
