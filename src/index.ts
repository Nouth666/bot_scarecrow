import { Bot } from 'grammy';
import { ADMIN_PANEL_URL, BOT_TOKEN, isAuthorizedAdmin } from './config';
import { buildAdminKeyboard, buildAdminMessage, buildCatalogKeyboard, buildWelcomeMessage } from './messages';

const bot = new Bot(BOT_TOKEN);

bot.command('start', async (ctx) => {
  // ctx.from — данные пользователя Telegram (id, username, first_name, last_name),
  // которые Telegram передаёт боту напрямую при обращении к нему.
  const firstName = ctx.from?.first_name;

  await ctx.reply(buildWelcomeMessage(firstName), {
    parse_mode: 'HTML',
    reply_markup: buildCatalogKeyboard(),
  });
});

/**
 * /admin — открывает Admin Panel как Telegram Mini App, но ТОЛЬКО для владельца
 * магазина (Telegram ID из ADMIN_TELEGRAM_IDS в .env). Для всех остальных
 * пользователей команда не отвечает вообще — ни ошибкой, ни отказом, чтобы даже
 * не намекать на существование админки. Это намеренное решение по безопасности
 * (согласовано с владельцем магазина), а не недоработка.
 */
bot.command('admin', async (ctx) => {
  if (!ADMIN_PANEL_URL || !isAuthorizedAdmin(ctx.from?.id)) {
    return; // тишина — см. пояснение выше
  }

  await ctx.reply(buildAdminMessage(), {
    reply_markup: buildAdminKeyboard(),
  });
});

bot.catch((err) => {
  console.error('[nouth-shop-bot] Ошибка обработки апдейта:', err.error);
});

bot.start({
  onStart: (botInfo) => {
    console.log(`[nouth-shop-bot] Бот @${botInfo.username} запущен и готов принимать /start`);
  },
});
