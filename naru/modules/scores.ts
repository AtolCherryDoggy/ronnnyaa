// The teams' scores, as the scoreboard over every page shows them.
import { type Ctx, iso } from "./core.js";

/** What the scoreboard's four digits can show. */
export const MIN_SCORE = -999;
export const MAX_SCORE = 9999;

export async function teamScores(ctx: Ctx) {
  const { rows } = await ctx.sql<{
    team: string;
    glyph: string;
    name: string;
    score: number;
    updated_at: number | null;
  }>`
    SELECT team, glyph, name, score, updated_at FROM team_scores
    ORDER BY position`;
  return rows.map((row) => ({ ...row, updated_at: iso(row.updated_at) }));
}
