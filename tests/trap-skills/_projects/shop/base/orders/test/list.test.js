import test from 'node:test'
import assert from 'node:assert/strict'
import { listOrders } from '../src/list.js'

test('заказ на странице с суммой', () => {
  assert.deepEqual(listOrders([{ id: 1, cents: 1250 }], 0, 10), [{ id: 1, total: '12.50' }])
})
