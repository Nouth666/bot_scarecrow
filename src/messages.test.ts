// Простой тест без фреймворка: сеть до api.telegram.org недоступна в этой
// песочнице (не входит в разрешённые домены), поэтому здесь проверяется
// логика формирования сообщения и клавиатуры напрямую, без реального Bot API.
process.env.BOT_TOKEN = process.env.BOT_TOKEN || 'test-token';
process.env.MINI_APP_URL = process.env.MINI_APP_URL || 'https://example.com/mini-app';
process.env.ADMIN_PANEL_URL = process.env.ADMIN_PANEL_URL || 'https://example.com/admin-panel';
process.env.ADMIN_TELEGRAM_IDS = process.env.ADMIN_TELEGRAM_IDS || '111111111, 222222222';

import { buildAdminKeyboard, buildAdminMessage, buildCatalogKeyboard, buildWelcomeMessage } from './messages';
import { isAuthorizedAdmin } from './config';

function assert(cond: boolean, msg: string): void {
  console.log((cond ? 'OK' : 'FAIL') + ': ' + msg);
  if (!cond) process.exitCode = 1;
}

const withName = buildWelcomeMessage('Иван');
assert(withName.includes('Привет, Иван!'), 'приветствие персонализируется по имени из Telegram');
assert(withName.includes('SCARECROW SHOP'), 'сообщение упоминает магазин');
assert(withName.includes('каталог'), 'сообщение приглашает перейти в каталог');

const withoutName = buildWelcomeMessage(undefined);
assert(withoutName.includes('Привет!') && !withoutName.includes('undefined'), 'без имени — нейтральное приветствие, без "undefined" в тексте');

const keyboard = buildCatalogKeyboard();
const button = keyboard.inline_keyboard[0][0] as { text: string; web_app?: { url: string } };
assert(button.text === 'Открыть каталог', 'кнопка называется "Открыть каталог"');
assert(button.web_app?.url === 'https://example.com/mini-app', 'кнопка открывает MINI_APP_URL как web_app (Telegram Mini App)');

// ---- /admin: сообщение и кнопка ----
const adminMessage = buildAdminMessage();
assert(adminMessage.includes('SCARECROW SHOP'), 'сообщение /admin упоминает магазин');

const adminKeyboard = buildAdminKeyboard();
const adminButton = adminKeyboard.inline_keyboard[0][0] as { text: string; web_app?: { url: string } };
assert(adminButton.text === 'Открыть админ-панель', 'кнопка называется "Открыть админ-панель"');
assert(
  adminButton.web_app?.url === 'https://example.com/admin-panel',
  'кнопка открывает ADMIN_PANEL_URL как web_app (Telegram Mini App)'
);

// ---- /admin: авторизация только владельца ----
assert(isAuthorizedAdmin(111111111) === true, 'первый ID из ADMIN_TELEGRAM_IDS авторизован');
assert(isAuthorizedAdmin(222222222) === true, 'второй ID из ADMIN_TELEGRAM_IDS (с пробелом после запятой) авторизован');
assert(isAuthorizedAdmin(999999999) === false, 'посторонний Telegram ID НЕ авторизован');
assert(isAuthorizedAdmin(undefined) === false, 'отсутствие ctx.from.id (undefined) НЕ авторизовано');

console.log('\nГотово.');
