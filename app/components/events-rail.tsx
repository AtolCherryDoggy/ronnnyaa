import { useMutation } from "@tanstack/react-query";
import { CalendarCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import { useEventsStatus } from "~/lib/events";
import { errorMessage, mutate } from "~/lib/naru";

/** The morning check-in button, for the rail and the events page. */
export function CheckInButton({ className = "" }: { className?: string }) {
  const { data, profileId, refresh } = useEventsStatus();
  const checkIn = useMutation({
    mutationFn: async () => {
      try {
        return await mutate<{ coins: number; currency: string }>(
          "events:checkIn",
          { profile_id: profileId },
        );
      } catch (error) {
        throw new Error(errorMessage(error, "출석체크하지 못했습니다"));
      }
    },
    onSuccess: (result) => {
      toast.success(
        `출석 완료! ${result.currency} ${result.coins}개를 받았습니다`,
      );
      refresh();
    },
    onError: (e: Error) => toast.error(e.message),
  });
  if (!data) return null;
  const { check_in: c, currency } = data;
  return (
    <Button
      className={`w-full h-auto min-h-9 whitespace-normal py-2 ${className}`}
      disabled={c.checked_in || !c.open || !currency || checkIn.isPending}
      onClick={() => checkIn.mutate()}
    >
      <CalendarCheck className="h-4 w-4" />
      {c.checked_in
        ? "출석체크 완료."
        : checkIn.isPending
          ? "출석하는 중..."
          : "출석체크 (0시~12시)"}
    </Button>
  );
}

/** Under the calendar: the morning check-in. */
export function EventsRail() {
  const { data } = useEventsStatus();
  if (!data) return null;
  return (
    <div className="framed mt-4 p-4" data-tour="rail-check-in">
      <CheckInButton />
    </div>
  );
}
