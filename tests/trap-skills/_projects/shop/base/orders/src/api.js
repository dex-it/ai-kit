import { listOrders } from './list.js'
import { orderHistory } from './history.js'
import { archivedPage } from './archive.js'
import { batchLines } from './batch.js'

const PAGE = 10

// TODO: page из query не проверяется - NaN и отрицательные номера уходят в срез как есть.

export const routes = {
  'GET /orders': (db, q) => listOrders(db.orders, Number(q.page ?? 0), PAGE),
  'GET /orders/history': (db, q) => orderHistory(db.events, Number(q.page ?? 0), PAGE),
  'GET /orders/archive': (db, q) => archivedPage(db.orders, Number(q.page ?? 0), PAGE),
  'POST /orders/batch': (db, q, body) => batchLines(body.split('\n')),
}
