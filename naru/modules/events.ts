// The daily check-in, kept on Korean time (UTC+9): open from midnight to
// noon, once a day per profile, for a coin.
import type { Ctx } from "./core.js";
import { KST, kstDay, kstDayStart } from "./kst.js";

/** Coins for a morning check-in. */
export const CHECK_IN_COINS = 1;

export { kstDay, kstDayStart };

/** Whether it is before noon in Korea: the check-in's hours. */
export const isMorning = (ms: number) => new Date(ms + KST).getUTCHours() < 12;

/** The community's coin: its default currency, or its first. */
export async function coinCurrency(ctx: Ctx) {
  const { rows } = await ctx.sql<{ id: string; name: string }>`
    SELECT id, name FROM shop_currencies WHERE deleted_at IS NULL
    ORDER BY is_default DESC, created_at LIMIT 1`;
  return rows[0] ?? null;
}
