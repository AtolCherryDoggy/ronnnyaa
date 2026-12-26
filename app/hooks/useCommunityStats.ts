import { useQuery } from "@tanstack/react-query";
import { KEEP_FRESH, STATS_KEY } from "~/components/admin/types";
import { query } from "~/lib/naru";

interface Stats {
  applications: { pending: number; approved: number; rejected: number };
  members: { total: number };
}

/** Applications and members counted, for the owner and moderators. */
export function useCommunityStats(enabled = true) {
  return useQuery({
    queryKey: STATS_KEY,
    queryFn: () => query<Stats>("analytics:stats"),
    enabled,
    ...KEEP_FRESH,
  });
}
