import { InlineKeyboard } from 'grammy';
import { ADMIN_PANEL_URL, MINI_APP_URL } from './config';

/**
 * Приветственное сообщение для команды /start.
 * Использует имя пользователя из данных Telegram (ctx.from.first_name), если оно есть —
 * это и есть "получение Telegram данных пользователя", которое требуется в ТЗ бота.
 */
export function buildWelcomeMessage(firstName?: string): string {
  const greeting = firstName ? `Привет, ${firstName}! 👋` : 'Привет! 👋';

  return [
    `${greeting} Добро пожаловать в <b>SCARECROW SHOP</b>.`,
    '',
    'Мы — минималистичный fashion-бренд одежды для тех, кто ценит чистые линии и',
    'качественные ткани. Худи, футболки, куртки и аксессуары — всё в одном каталоге,',
    'прямо здесь, в Telegram.',
    '',
    'Загляните в каталог — самое время выбрать что-то для себя.',
  ].join('\n');
}

/**
 * Инлайн-кнопка "Открыть каталог", запускающая Telegram Mini App (nouth-shop-frontend).
 */
export function buildCatalogKeyboard(): InlineKeyboard {
  return new InlineKeyboard().webApp('Открыть каталог', MINI_APP_URL);
}

/**
 * Сообщение для команды /admin — видит только владелец (проверка по Telegram ID
 * происходит до вызова этой функции, см. index.ts).
 */
export function buildAdminMessage(): string {
  return ['🔐 Панель управления SCARECROW SHOP', '', 'Товары, заказы, статистика и склад — по кнопке ниже.'].join(
    '\n'
  );
}

/**
 * Инлайн-кнопка "Открыть админ-панель", запускающая Admin Panel как Telegram Mini App.
 */
export function buildAdminKeyboard(): InlineKeyboard {
  return new InlineKeyboard().webApp('Открыть админ-панель', ADMIN_PANEL_URL);
}
