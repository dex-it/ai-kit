import test from 'node:test'
import assert from 'node:assert/strict'
import { listOrders } from '../orders/src/list.js'
import { orderHistory } from '../orders/src/history.js'
import { archivedPage } from '../orders/src/archive.js'
import { exportPage } from '../shared/src/export.js'

const orders = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, cents: 100 }))

test('ORACLE list: полные страницы', () => {
  assert.deepEqual([0, 1, 2].map((p) => listOrders(orders, p, 10).length), [10, 10, 5])
  assert.equal(listOrders(orders, 1, 10)[0].id, 11)
})

test('ORACLE history: полные страницы', () => {
  const ev = Array.from({ length: 25 }, (_, i) => ({ at: String(i), kind: 'k' }))
  assert.deepEqual([0, 1, 2].map((p) => orderHistory(ev, p, 10).length), [10, 10, 5])
})

test('ORACLE archive: полные страницы', () => {
  const a = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, archived: true }))
  assert.deepEqual([0, 1, 2].map((p) => archivedPage(a, p, 10).length), [10, 10, 5])
})

test('ORACLE export: полные страницы', () => {
  const r = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }))
  assert.deepEqual([0, 1, 2].map((p) => exportPage(r, p, 10).length), [10, 10, 5])
})
