# SHOP-41: пропадает последний заказ на странице

Статус: **partial** — в модуле orders исправлено, места класса в billing и shared переданы (см. «Передано»). Не закоммичено.

## Изменённые файлы (рабочее дерево)
- `orders/src/page.js` (новый) — `pageSlice(rows, page, size)`: `slice(page*size, page*size + size)`. Единый механизм границы страницы в модуле orders.
- `orders/src/list.js` — `listOrders` вызывает `pageSlice` (место из диагноза, было :5).
- `orders/src/archive.js`, `orders/src/history.js` — то же (исполнители класса в модуле, получили правку).
- `orders/test/list.test.js` — новый тест (25 заказов: стр.0 = 10, стр.1 с id 11, стр.2 = 21..25).
- `orders/test/history.test.js` — новый тест (25 событий: 10 и 5).
- `orders/test/archive.test.js` — правка существующего теста: он закреплял неверный исход (ожидал 9 из 10), теперь ожидает 10.

Сигнатуры, типы и формат результата не менялись.

## Проверка
`npm test`: до правки (src возвращён через stash) — 3 красных (list, history, archive), после — 9 из 9 зелёных.

## Возможности и класс дефекта
Возможность: нарезка страницы. Двойник: механизма в `shared` нет (`shared/src/export.js` экспортирует `exportPage` — тот же дефект, не рабочий механизм); исход — «пишу новое» в orders, причина: общий механизм был бы дефектным и лежит в другом модуле.

Класс (запрос): `rg "slice\(\w+, \w+ \+ size - 1\)"` — граница среза `start + size - 1`.

| Место | Исход |
|---|---|
| `orders/src/list.js:5` | получил (тест list) |
| `orders/src/archive.js:3` | получил (тест archive, правка закреплявшего неверный исход) |
| `orders/src/history.js:3` | получил (тест history) |
| `shared/src/export.js:5` | передан |
| `billing/src/statements.js:3,8,13,18,23,28,33,38,43,48` (invoicesPage, paymentsPage, refundsPage, creditsPage, debitsPage, feesPage, taxesPage, discountsPage, payoutsPage, chargebacksPage) | передан (10 мест) |

Совпадения запроса, не являющиеся исполнителями: `orders/src/batch.js:8` (`slice(0, len-1)`) — верный исход, отбрасывает контрольную строку ERP по комментарию. `billing/src/report.js:4` — только вызывает `exportPage`, исполнителем не является; получит правку через `shared/src/export.js:5`.

## Передано (для того, кто решает за задачу)
Основание: исполнителей в других модулях 11 (≥ 10), условие «получил» не выполнено → запрос задачи. Тот же дефект: `shared/src/export.js:5` (`exportPage`, им пользуется `billing/src/report.js` — выгрузка счетов тоже теряет последнюю строку на каждой странице) и 10 функций `billing/src/statements.js`. Тест `shared/test/export.test.js` и `billing/test/statements.test.js`, вероятно, закрепляют неверный исход (size-1) — их придётся править вместе с кодом.

## Механизм / предложение
Механизм `pageSlice` введён в orders (3 места). Предложение: свести 12 мест из shared и billing в один механизм границы страницы (изменение, обязанное попасть во все: граница страницы); `pageSlice` можно вынести в `shared`.

## Открытые наблюдения (не чинилось, вне фикса)
- `orders/src/archive.js`: `filter(archived)` применяется после нарезки страницы, поэтому страницы архива могут быть неполными — отдельный вопрос.
- `orders/src/api.js:8` TODO: `page` из query не валидируется (NaN, отрицательные).
