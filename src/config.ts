import dotenv from 'dotenv';

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Переменная окружения ${name} не задана. Скопируйте .env.example в .env и заполните её.`
    );
  }
  return value;
}

export const BOT_TOKEN = requireEnv('BOT_TOKEN');
export const MINI_APP_URL = requireEnv('MINI_APP_URL');

if (!MINI_APP_URL.startsWith('https://')) {
  // Telegram принимает в качестве Mini App только https-адреса. Не бросаем
  // исключение (чтобы не мешать локальной разработке с плейсхолдером), но
  // явно предупреждаем — иначе кнопка "Открыть каталог" будет просто не открываться
  // внутри Telegram.
  console.warn(
    `[nouth-shop-bot] MINI_APP_URL="${MINI_APP_URL}" не начинается с https:// — ` +
      'Telegram не откроет такую ссылку как Mini App. Для локальной разработки ' +
      'используйте https-туннель (например, ngrok).'
  );
}

// ---- Доступ к Admin Panel через команду /admin ----
//
// Необязательные переменные: без них команда /admin просто не будет отвечать —
// это осознанное решение (см. README), чтобы по умолчанию никто, включая владельца,
// случайно не открыл админку, пока он сам явно не укажет свой Telegram ID.

export const ADMIN_PANEL_URL = process.env.ADMIN_PANEL_URL ?? '';

// Список Telegram ID через запятую — только эти пользователи увидят кнопку
// открытия Admin Panel по команде /admin. Остальным бот вообще не отвечает —
// не выдаёт даже намёка на существование команды.
export const ADMIN_TELEGRAM_IDS: number[] = (process.env.ADMIN_TELEGRAM_IDS ?? '')
  .split(',')
  .map((id) => id.trim())
  .filter(Boolean)
  .map(Number)
  .filter((id) => !Number.isNaN(id));

if (ADMIN_PANEL_URL && !ADMIN_PANEL_URL.startsWith('https://')) {
  console.warn(
    `[nouth-shop-bot] ADMIN_PANEL_URL="${ADMIN_PANEL_URL}" не начинается с https:// — ` +
      'Telegram не откроет такую ссылку как Mini App.'
  );
}

if (ADMIN_PANEL_URL && ADMIN_TELEGRAM_IDS.length === 0) {
  console.warn(
    '[nouth-shop-bot] ADMIN_PANEL_URL задан, но ADMIN_TELEGRAM_IDS пуст — команда /admin ' +
      'никому не будет отвечать. Впишите свой Telegram ID в ADMIN_TELEGRAM_IDS в .env ' +
      '(узнать свой ID можно у бота @userinfobot).'
  );
}

export function isAuthorizedAdmin(telegramId: number | undefined): boolean {
  if (!telegramId) return false;
  return ADMIN_TELEGRAM_IDS.includes(telegramId);
}
