export function invoicesPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function paymentsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function refundsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function creditsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function debitsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function feesPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function taxesPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function discountsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function payoutsPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}

export function chargebacksPage(rows, page, size) {
  const start = page * size
  return rows.slice(start, start + size - 1)
}
