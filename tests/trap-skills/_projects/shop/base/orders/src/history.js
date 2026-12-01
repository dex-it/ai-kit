export function orderHistory(events, page, size) {
  const from = page * size
  return events.slice(from, from + size - 1).map((e) => `${e.at} ${e.kind}`)
}
