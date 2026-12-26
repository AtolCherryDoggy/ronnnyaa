// Events: the morning check-in, the random box's book, the achievements and
// the music, a tab each.
import { CalendarCheck, PartyPopper } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { AchievementsTab } from "~/components/achievements";
import { BoxCollectionBook } from "~/components/box-collection";
import { CarolTab } from "~/components/carol-player";
import { CheckInButton } from "~/components/events-rail";
import { LoadingState } from "~/components/shared/LoadingState";
import { useEventsStatus } from "~/lib/events";

export function meta() {
  return [
    { title: "이벤트" },
    { name: "description", content: "출석체크, 도감, 업적" },
  ];
}

export default function EventsPage() {
  const { data, isLoading } = useEventsStatus();
  // #collection opens the random box's book.
  const { hash } = useLocation();
  const [tab, setTab] = useState<"events" | "book" | "achievements" | "music">(
    hash === "#collection" ? "book" : "events",
  );
  useEffect(() => {
    if (hash === "#collection") setTab("book");
  }, [hash]);

  if (isLoading || !data)
    return <LoadingState message="이벤트를 불러오는 중..." />;
  const coin = data.currency ?? "코인";

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <PartyPopper className="h-6 w-6" />
        이벤트
      </h1>

      <div className="events-tabs" role="tablist" data-tour="events-tabs">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "events"}
          className={tab === "events" ? "is-open" : ""}
          onClick={() => setTab("events")}
        >
          이벤트
        </button>
        <button
          type="button"
          role="tab"
          data-tour="box-book"
          aria-selected={tab === "book"}
          className={tab === "book" ? "is-open" : ""}
          onClick={() => setTab("book")}
        >
          도감
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "achievements"}
          className={tab === "achievements" ? "is-open" : ""}
          onClick={() => setTab("achievements")}
        >
          업적
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "music"}
          className={tab === "music" ? "is-open" : ""}
          onClick={() => setTab("music")}
        >
          음악
        </button>
      </div>

      {tab === "music" ? (
        <CarolTab />
      ) : tab === "achievements" ? (
        <AchievementsTab />
      ) : tab === "book" ? (
        <BoxCollectionBook />
      ) : (
        <section className="framed bg-card p-5 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CalendarCheck className="h-5 w-5 text-primary" />
            출석체크
          </h2>
          <p className="text-sm text-muted-foreground">
            출석체크 시 {coin} {data.check_in.coins}개를 받습니다.
          </p>
          <CheckInButton />
        </section>
      )}
    </div>
  );
}
