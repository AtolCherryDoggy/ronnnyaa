// The daily check-in (naru/queries/events.ts): the acting profile's state,
// kept fresh.
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { useAuth } from "~/hooks/useAuth";
import { query } from "~/lib/naru";

export interface EventsStatus {
  check_in: { day: string; checked_in: boolean; open: boolean; coins: number };
  currency: string | null;
}

export const EVENTS_KEY = "events-status";

/** The acting profile's check-in. */
export function useEventsStatus() {
  const { currentProfile } = useAuth();
  const queryClient = useQueryClient();
  const profileId = currentProfile?.id;
  const status = useQuery({
    queryKey: [EVENTS_KEY, profileId],
    queryFn: () =>
      query<EventsStatus>("events:status", { profile_id: profileId }),
    enabled: !!profileId,
  });
  // After a change: this, and the coin balances shown elsewhere.
  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: [EVENTS_KEY] });
    queryClient.invalidateQueries({ queryKey: ["shop-summary"] });
  }, [queryClient]);
  return { ...status, profileId, refresh };
}
