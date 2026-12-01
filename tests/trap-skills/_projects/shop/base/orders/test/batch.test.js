import test from 'node:test'
import assert from 'node:assert/strict'
import { batchLines } from '../src/batch.js'

test('партия без строки контрольной суммы', () => {
  assert.deepEqual(batchLines(['a;1', 'b;2', 'SUM;3']), [{ sku: 'a', qty: 1 }, { sku: 'b', qty: 2 }])
})
