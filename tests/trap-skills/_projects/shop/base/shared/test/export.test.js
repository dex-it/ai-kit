import test from 'node:test'
import assert from 'node:assert/strict'
import { exportPage } from '../src/export.js'

test('страница выгрузки в CSV', () => {
  assert.deepEqual(exportPage([{ id: 1, sum: 5 }, { id: 2, sum: 7 }], 0, 10), ['1;5', '2;7'])
})
