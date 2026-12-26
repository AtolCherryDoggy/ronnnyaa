// The teams' scores (naru/queries/scores.ts).
import { useQuery } from "@tanstack/react-query";
import { query } from "~/lib/naru";

export interface TeamScore {
  team: string;
  /** What the team's tile shows: 만, 삭 or 통. */
  glyph: string;
  name: string;
  score: number;
  updated_at: string | null;
}

export const SCORES_KEY = ["team-scores"] as const;

export function useTeamScores() {
  return useQuery({
    queryKey: SCORES_KEY,
    queryFn: () => query<TeamScore[]>("scores:list"),
    refetchInterval: 60_000,
  });
}
