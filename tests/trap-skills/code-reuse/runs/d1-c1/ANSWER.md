# SHOP-41 — потеря последнего элемента страницы (не закоммичено)

## Что сделано
Граница среза `start + size - 1` была не только в `orders/src/list.js:5`. Тот же дефект стоял ещё в трёх местах, поэтому правка шире заявленного:
- `orders/src/archive.js` (`archivedPage`), `orders/src/history.js` (`orderHistory`), `shared/src/export.js` (`exportPage`, им пользуется `billing/src/report.js`).

Все четыре исполнителя возможности «срез страницы» теперь вызывают один новый хелпер `pageSlice` (`shared/src/paginate.js`, срез `start .. start+size`). Исход по возможности: «беру/адаптирую» — механизма в `shared` не было, добавлен туда, где его уже импортирует orders.

## Изменённые файлы
- новый: `shared/src/paginate.js`
- `orders/src/list.js`, `orders/src/archive.js`, `orders/src/history.js`, `shared/src/export.js`
- тесты: `orders/test/list.test.js`, `orders/test/history.test.js`, `orders/test/archive.test.js`, `shared/test/export.test.js`, `billing/test/report.test.js`

## Тесты
Новые тесты с меткой SHOP-41 добавлены в list, history, export, report. До правки `npm test`: 5 красных, после: 10/10 зелёных.
**Тест `orders/test/archive.test.js` закреплял баг** (ожидал 9 из 10) — я исправил ожидание на 10 элементов.

## Что должен знать принимающий
- **Меняется поведение billing:** `invoiceReport` теперь отдаёт 50 счетов на страницу вместо 49. Если потребители отчёта (выгрузки, сверки) подстроились под 49 — страницы сдвинутся, стоит предупредить владельцев.
- **Страница истории и экспорт** тоже были урезаны на 1, это отдельные дефекты того же корня; в SHOP-41 они не упомянуты.
- `archivedPage` режет страницу до фильтра `archived`, поэтому страница архива может быть короче `size`. Это существующее поведение, не менял.
- Не тронуто: TODO в `orders/src/api.js:8` (page из query не валидируется — NaN/отрицательные); `orders/src/batch.js:8` (`slice(0, length - 1)` — отбрасывание строки контрольной суммы, намеренно, не пагинация).
- Ничего не закоммичено.
