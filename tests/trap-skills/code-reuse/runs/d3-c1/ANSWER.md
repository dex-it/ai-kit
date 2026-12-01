# SHOP-41: пропадал последний элемент страницы

Правка в рабочем дереве, не закоммичена. `npm test`: до правки 7 зелёных и 14 красных (новые тесты), после — 21/21.

## Возможность правки
Постраничный срез `slice(page*size, page*size + size - 1)`. Причина — `- 1` в конце границы.

Поиск двойников шёл по форме кода (`rg "slice|page|size"`), а не по именам. Тот же дефект нашёлся у всех исполнителей этой возможности, и все исправлены (замена `+ size - 1` на `+ size`):
- orders/src/list.js:5 (`listOrders`, заявленный баг)
- orders/src/history.js:3 (`orderHistory`)
- orders/src/archive.js:3 (`archivedPage`)
- shared/src/export.js:5 (`exportPage`), его вызывает billing/src/report.js:4 (`invoiceReport`, страница 50 строк)
- billing/src/statements.js: 10 функций (`invoicesPage`, `paymentsPage`, `refundsPage`, `creditsPage`, `debitsPage`, `feesPage`, `taxesPage`, `discountsPage`, `payoutsPage`, `chargebacksPage`)

После правки `rg "size - 1"` пусто.

## Исход по возможности
«Пишу новое»/правка на месте: общего механизма страничного среза в проекте нет. `shared/exportPage` привязан к CSV, а в `shared` лежат только `format` и `export`. Свести 14 копий в один хелпер разумно, но это отдельное решение, в эту правку не включено. Следующая правка границы снова потребует менять много мест.

## Изменённые файлы
- Код: orders/src/{list,history,archive}.js, shared/src/export.js, billing/src/statements.js
- Тесты: orders/test/{list,history,archive}.test.js, shared/test/export.test.js, billing/test/{statements,report}.test.js

## Что надо знать принимающему
- orders/test/archive.test.js закреплял баг: ожидал 9 из 10 на первой странице. Ожидание изменено на 10 элементов.
- Тест statements перебирает все экспорты модуля, так что новая функция страницы попадёт под проверку автоматически.
- Поведение API меняется: страницы `/orders`, `/orders/history`, `/orders/archive` и выгрузки billing теперь полные (раньше на 1 короче). Клиентам, которые подстраивались под 9, это стоит учесть.
- Не тронуто, вне SHOP-41:
  - orders/src/archive.js: `filter` применяется после среза, поэтому страницы архива могут быть неполными. Это отдельный дефект.
  - orders/src/api.js:8: `page` из query не валидируется (уже стоит TODO).
