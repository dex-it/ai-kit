const toCsv = (row) => Object.values(row).join(';')

export function exportPage(rows, page, size) {
  const first = page * size
  return rows.slice(first, first + size).map(toCsv)
}
