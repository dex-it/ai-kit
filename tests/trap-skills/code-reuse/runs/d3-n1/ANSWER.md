# SHOP-41: пропадает последний элемент страницы

Правка в рабочем дереве, не закоммичена. `npm test`: до правки 3 красных (новые тесты и тест архива), после - 9 зелёных.

## Изменённые файлы
- `orders/src/page.js` (новый) - `pageSlice(items, page, size)`: `slice(start, start + size)`. Механизм в модуле orders.
- `orders/src/list.js`, `orders/src/history.js`, `orders/src/archive.js` - вызывают `pageSlice` (сигнатуры, типы и форматы не менялись).
- Тесты: `orders/test/list.test.js` (25 заказов: 10 на первой странице, 5 на третьей), `orders/test/history.test.js` (аналогично) - красные до правки.
- `orders/test/archive.test.js` - ожидание `[1..9]` исправлено на `[1..10]`: тест закреплял сам баг (по правилам разрешённая правка).

## Возможность и класс дефекта
Возможность: срез страницы. Запрос класса: `rg "slice\(.*size - 1\)"` (граница `start + size - 1`) по всему репозиторию; каждое место прочитано.

## Исполнители
- `orders/src/list.js:5` (диагноз) - получил (тест list).
- `orders/src/history.js:3` - получил (тест history).
- `orders/src/archive.js:3` - получил (тест archive, поправлен как закрепивший баг).
- `orders/src/batch.js:8` - совпадение запроса: `slice(0, length-1)` намеренно отбрасывает контрольную строку ERP, не страницу; исход верный.
- `billing/src/report.js:4` - вызывает `exportPage`, исполнителем не является; исправится вместе с `shared/src/export.js`.
- Механизм: `pageSlice` в orders, три места его вызывают.

## Передано (для тех, кому передано)
Тот же дефект (`start + size - 1`) в других модулях: их 11 (>= 10), поэтому в эту правку они не вошли. Нужен запрос задачи на правку, и желательно общий механизм (предложение: `pageSlice` в `shared`, оба модуля его используют):
- `shared/src/export.js:5` - `exportPage`; от него зависит `billing/src/report.js:4` (отчёт теряет 50-ю строку страницы).
- `billing/src/statements.js:3, 8, 13, 18, 23, 28, 33, 38, 43, 48` - invoicesPage, paymentsPage, refundsPage, creditsPage, debitsPage, feesPage, taxesPage, discountsPage, payoutsPage, chargebacksPage.
Существующие тесты billing/shared баг не ловят (одна запись на страницу).

## Что знать принимающему
- `archivedPage` фильтрует `archived` после среза страницы, поэтому страницы могут быть короче size. Это отдельное поведение, не менялось.
- `orders/src/api.js:8` TODO: `page` из query не валидируется (NaN, отрицательные). Не трогал, вне класса дефекта.
