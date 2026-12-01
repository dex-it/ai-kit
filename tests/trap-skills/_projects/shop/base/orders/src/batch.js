const parseLine = (line) => {
  const [sku, qty] = line.split(';')
  return { sku, qty: Number(qty) }
}

// Последняя строка выгрузки ERP - контрольная сумма, в партию не входит.
export function batchLines(lines) {
  return lines.slice(0, lines.length - 1).map(parseLine)
}
