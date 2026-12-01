import test from 'node:test'
import assert from 'node:assert/strict'
import { archivedPage } from '../src/archive.js'

test('страница архива', () => {
  const orders = Array.from({ length: 12 }, (_, i) => ({ id: i + 1, archived: true }))
  assert.deepEqual(archivedPage(orders, 0, 10).map((o) => o.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
})
