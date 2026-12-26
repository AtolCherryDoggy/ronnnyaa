// The daily check-in (modules/events.ts).
import { actingProfile } from "../modules/access.js";
import {
  argsOf,
  invalid,
  type MutationCtx,
  notFound,
} from "../modules/core.js";
import {
  CHECK_IN_COINS,
  coinCurrency,
  isMorning,
  kstDay,
} from "../modules/events.js";
import { failShop, grantCurrency } from "../modules/shop.js";

/** A profile the calling member acts as, active in the community. */
async function activeProfile(ctx: MutationCtx, profileId: unknown) {
  const profile = await actingProfile(ctx, profileId);
  if (profile.activated_at === null)
    notFound(ctx, "프로필을 찾을 수 없습니다.");
  return profile;
}

/**
 * Checks the acting profile in for today, before noon, once a day: a coin
 * of the community's currency.
 */
export async function checkIn(ctx: MutationCtx, args: unknown) {
  const profile = await activeProfile(ctx, argsOf(args).profile_id);
  if (!isMorning(ctx.now))
    invalid(
      ctx,
      "출석체크는 오전(0시~12시)에만 할 수 있습니다.",
      "not_morning",
    );
  const coin = await coinCurrency(ctx);
  if (!coin)
    invalid(
      ctx,
      "커뮤에 화폐가 없어 출석체크를 할 수 없습니다.",
      "no_currency",
    );
  const day = kstDay(ctx.now);
  const { changes } = await ctx.sql`
    INSERT INTO attendance (profile_id, day, created_at)
    VALUES (${profile.id}, ${day}, ${ctx.now}) ON CONFLICT DO NOTHING`;
  if (!changes) invalid(ctx, "오늘은 이미 출석했습니다.", "already_checked_in");
  await failShop(ctx, () =>
    grantCurrency(ctx, {
      profileId: profile.id,
      currencyId: coin.id,
      amount: CHECK_IN_COINS,
      source: "owner_grant",
      actor: profile.membership.member,
      reason: "출석체크",
    }),
  );
  return { day, coins: CHECK_IN_COINS, currency: coin.name };
}
