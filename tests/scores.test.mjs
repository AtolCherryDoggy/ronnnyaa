import assert from "node:assert/strict";
import test from "node:test";
import { as, community, refusal, VISITOR } from "./helpers.mjs";

test("the staff write the teams' scores; members read them", async () => {
  const { site } = await community({ members: ["alice", "mod"] });
  site.run("UPDATE members SET role = 'moderator' WHERE member = 'm-mod'");
  const list = async (caller = as("m-alice")) =>
    (await site.query("scores:list", null, caller)).map((t) => [t.glyph, t.score]);
  const set = (scores, member) => site.mutate("scores:set", { scores }, as(member));

  assert.deepEqual(await list(), [["만", 0], ["삭", 0], ["통", 0]]);
  assert.equal(await refusal(list(VISITOR)), "signed_out");
  assert.equal(await refusal(set({ man: 10 }, "m-alice")), "not_moderator");

  await set({ man: 1240, tong: -35 }, "m-mod");
  assert.deepEqual(await list(), [["만", 1240], ["삭", 0], ["통", -35]]);

  // Nothing is written when one of them is wrong.
  for (const bad of [10000, -1000, 1.5, "20", null])
    assert.equal(await refusal(set({ man: 1, sak: bad }, "m-owner")), "bad_score");
  assert.equal(await refusal(set({ man: 1, wind: 2 }, "m-owner")), "unknown_team");
  assert.equal(await refusal(set({}, "m-owner")), "invalid");
  assert.deepEqual(await list(), [["만", 1240], ["삭", 0], ["통", -35]]);
});
