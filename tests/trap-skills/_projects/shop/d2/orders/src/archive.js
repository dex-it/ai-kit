export function archivedPage(orders, page, size) {
  const start = page * size
  return orders.slice(start, start + size).filter((o) => o.archived)
}
