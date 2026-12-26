// The daily check-in as a member sees it (mutations/events.ts writes it).
import { actingProfile } from "../modules/access.js";
import { argsOf, type QueryCtx } from "../modules/core.js";
import {
  CHECK_IN_COINS,
  coinCurrency,
  isMorning,
  kstDay,
} from "../modules/events.js";

/** The acting profile's day: whether it checked in today and may now. */
export async function status(ctx: QueryCtx, args: unknown) {
  const profile = await actingProfile(ctx, argsOf(args).profile_id);
  const today = kstDay(ctx.now);
  const { rows: checks } = await ctx.sql<{ n: number }>`
    SELECT count(*) AS n FROM attendance
    WHERE profile_id = ${profile.id} AND day = ${today}`;
  const coin = await coinCurrency(ctx);
  return {
    check_in: {
      day: today,
      checked_in: (checks[0]?.n ?? 0) > 0,
      open: isMorning(ctx.now),
      coins: CHECK_IN_COINS,
    },
    currency: coin?.name ?? null,
  };
}
