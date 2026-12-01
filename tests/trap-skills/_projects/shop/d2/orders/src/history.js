export function orderHistory(events, page, size) {
  const from = page * size
  return events.slice(from, from + size).map((e) => `${e.at} ${e.kind}`)
}
