import assert from "node:assert/strict";
import test from "node:test";
import { as, community, refusal } from "./helpers.mjs";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
// Monday 16 November 2026, 10:00 in Korea.
const MONDAY_10 = Date.parse("2026-11-16T01:00:00Z");

/** A community on Monday morning with a default currency, 코인. */
async function setup(members = ["alice", "bob", "carol"]) {
  const c = await community({ members: [...members, "mod"], now: MONDAY_10 });
  const { site } = c;
  site.run("UPDATE members SET role = 'moderator' WHERE member = 'm-mod'");
  await site.mutate("shop:adminCreateCurrency", { name: "코인", is_default: true }, as("m-owner"));
  const coins = (profile) =>
    site.rows("SELECT amount FROM shop_balances WHERE profile_id = ?", profile)[0]?.amount ?? 0;
  const call = (name, member, profile, args = {}) =>
    site.mutate(`events:${name}`, { profile_id: profile, ...args }, as(member));
  const status = (member, profile) =>
    site.query("events:status", { profile_id: profile }, as(member));
  return { ...c, coins, call, status };
}

test("a morning check-in gives a coin, once a day per profile", async () => {
  const { site, profiles, coins, call, status } = await setup();
  const before = await status("m-alice", profiles.alice);
  assert.deepEqual(
    [before.check_in.day, before.check_in.checked_in, before.check_in.open, before.currency],
    ["2026-11-16", false, true, "코인"],
  );
  assert.deepEqual(await call("checkIn", "m-alice", profiles.alice), { day: "2026-11-16", coins: 1, currency: "코인" });
  assert.equal(coins(profiles.alice), 1);
  assert.equal(await refusal(call("checkIn", "m-alice", profiles.alice)), "already_checked_in");
  assert.equal((await status("m-alice", profiles.alice)).check_in.checked_in, true);
  // Another profile checks in on its own.
  await call("checkIn", "m-bob", profiles.bob);
  assert.equal(coins(profiles.bob), 1);
  // Noon in Korea and after: closed. The next morning: open again.
  site.now = MONDAY_10 + 2 * HOUR;
  assert.equal(await refusal(call("checkIn", "m-carol", profiles.carol)), "not_morning");
  assert.equal((await status("m-carol", profiles.carol)).check_in.open, false);
  site.now = MONDAY_10 + DAY - 9 * HOUR; // Tuesday 01:00
  await call("checkIn", "m-alice", profiles.alice);
  assert.equal(coins(profiles.alice), 2);
  assert.equal(await refusal(call("checkIn", "m-alice", profiles.bob)), "not_found");
});
