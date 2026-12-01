import test from 'node:test'
import assert from 'node:assert/strict'
import { invoicesPage } from '../src/statements.js'

test('страница выписки', () => {
  assert.deepEqual(invoicesPage([{ id: 1 }], 0, 10), [{ id: 1 }])
})
