// The teams' scores, as the scoreboard over every page shows them.
import { iso } from "./core.js";
/** What the scoreboard's four digits can show. */
export const MIN_SCORE = -999;
export const MAX_SCORE = 9999;
export async function teamScores(ctx) {
    const { rows } = await ctx.sql `
    SELECT team, glyph, name, score, updated_at FROM team_scores
    ORDER BY position`;
    return rows.map((row) => ({ ...row, updated_at: iso(row.updated_at) }));
}
