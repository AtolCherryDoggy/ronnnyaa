// Writing the scoreboard (modules/scores.ts).
import { requireStaff } from "../modules/access.js";
import { argsOf, invalid, type MutationCtx } from "../modules/core.js";
import { MAX_SCORE, MIN_SCORE, teamScores } from "../modules/scores.js";

/**
 * Sets the scores in `scores`, by team ({ man: 1240 }); a team left out
 * keeps its own. Staff only. Answers every team's score.
 */
export async function set(ctx: MutationCtx, args: unknown) {
  const staff = await requireStaff(ctx);
  const given = Object.entries(argsOf(argsOf(args).scores));
  if (!given.length) invalid(ctx, "점수를 입력해 주세요.");
  const known = new Set((await teamScores(ctx)).map((row) => row.team));
  for (const [team, score] of given) {
    if (!known.has(team)) invalid(ctx, "없는 팀입니다.", "unknown_team");
    if (
      !Number.isInteger(score) ||
      (score as number) < MIN_SCORE ||
      (score as number) > MAX_SCORE
    )
      invalid(
        ctx,
        `점수는 ${MIN_SCORE}부터 ${MAX_SCORE}까지의 정수여야 합니다.`,
        "bad_score",
      );
  }
  for (const [team, score] of given)
    await ctx.sql`
      UPDATE team_scores SET score = ${score as number},
        updated_at = ${ctx.now}, updated_by = ${staff.member}
      WHERE team = ${team}`;
  return await teamScores(ctx);
}
