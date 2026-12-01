import { exportPage } from '../../shared/src/export.js'

export function invoiceReport(invoices, page) {
  return exportPage(invoices.map((i) => ({ id: i.id, sum: i.cents })), page, 50).join('\n')
}
