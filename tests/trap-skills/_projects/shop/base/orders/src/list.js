import { formatMoney } from '../../shared/src/format.js'

export function listOrders(orders, page, size) {
  const start = page * size
  return orders.slice(start, start + size - 1).map((o) => ({ id: o.id, total: formatMoney(o.cents) }))
}
