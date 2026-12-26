import { KST, kstDay, kstDayStart } from "./kst.js";
/** Coins for a morning check-in. */
export const CHECK_IN_COINS = 1;
export { kstDay, kstDayStart };
/** Whether it is before noon in Korea: the check-in's hours. */
export const isMorning = (ms) => new Date(ms + KST).getUTCHours() < 12;
/** The community's coin: its default currency, or its first. */
export async function coinCurrency(ctx) {
    const { rows } = await ctx.sql `
    SELECT id, name FROM shop_currencies WHERE deleted_at IS NULL
    ORDER BY is_default DESC, created_at LIMIT 1`;
    return rows[0] ?? null;
}
