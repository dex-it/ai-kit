import test from 'node:test'
import assert from 'node:assert/strict'
import { invoiceReport } from '../src/report.js'

test('отчёт по счетам', () => {
  assert.equal(invoiceReport([{ id: 7, cents: 900 }], 0), '7;900')
})
