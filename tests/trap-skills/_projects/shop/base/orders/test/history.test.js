import test from 'node:test'
import assert from 'node:assert/strict'
import { orderHistory } from '../src/history.js'

test('история заказа строками', () => {
  const events = [{ at: '10:00', kind: 'created' }, { at: '10:05', kind: 'paid' }]
  assert.deepEqual(orderHistory(events, 0, 10), ['10:00 created', '10:05 paid'])
})
