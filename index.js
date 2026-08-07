// Точка входа для хостинга (bothost.ru и подобных).
// Запускает TypeScript-код напрямую из src/, без отдельного шага сборки в dist/ —
// это важно для bothost: там папка dist/, созданная во время сборки образа,
// не сохраняется в момент запуска контейнера (см. документацию bothost про
// ошибку "Cannot find module '/app/dist/...'").
require('ts-node/register/transpile-only');
require('./src/index.ts');
