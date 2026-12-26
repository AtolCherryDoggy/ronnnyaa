// The scoreboard (modules/scores.ts), for members.
import { requireMembership } from "../modules/access.js";
import type { QueryCtx } from "../modules/core.js";
import { teamScores } from "../modules/scores.js";

/** Every team's score, in the scoreboard's order. */
export async function list(ctx: QueryCtx) {
  await requireMembership(ctx);
  return await teamScores(ctx);
}
