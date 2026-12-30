// Example screens for the first-visit tour (onboarding-tour.tsx): while the
// tour stands on a page, that page shows a few made-up entries beside its
// own, so a newcomer with no posts or items yet sees what they look like.
// Nothing here is saved; the entries go when the tour moves on.
import { useSyncExternalStore } from "react";
import type { ShopItem } from "~/hooks/useShopSummary";
import type { Post } from "~/types/post";

/** Which page's examples are showing. */
export type TourDemo = "post" | "notifications" | "shop" | "uses";

let current: TourDemo | null = null;
const listeners = new Set<() => void>();

export function setTourDemo(demo: TourDemo | null) {
  if (demo === current) return;
  current = demo;
  for (const listener of listeners) listener();
}

const subscribeDemo = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Whether `demo`'s examples are showing. */
export function useTourDemo(demo: TourDemo): boolean {
  return (
    useSyncExternalStore(
      subscribeDemo,
      () => current,
      () => null,
    ) === demo
  );
}

/** Example entries' IDs start so; pages make those rows inert. */
export const DEMO_ID = "tour-demo-";
export const isDemo = (id: string) => id.startsWith(DEMO_ID);

const minutesAgo = (n: number) =>
  new Date(Date.now() - n * 60_000).toISOString();

const HOST = {
  id: `${DEMO_ID}host`,
  name: "사회자",
  username: "host",
  profile_picture_url: null,
};
const PLAYER = {
  id: `${DEMO_ID}player`,
  name: "참가자",
  username: "player",
  profile_picture_url: null,
};

export const DEMO_POST: Post = {
  id: `${DEMO_ID}post`,
  content:
    "리치 케이지에 어서 오세요! 첫 대국 전에 따뜻한 녹차 한 잔 어떠신가요?",
  created_at: minutesAgo(5),
  updated_at: null,
  announcement: false,
  content_warning: null,
  pinned_at: null,
  author: HOST,
  images: [],
  in_reply_to_id: null,
  depth: 0,
  root_post_id: null,
  is_bookmarked: false,
  replies: [],
  reply_count: 2,
  has_more_replies: false,
  reactions: [
    {
      emoji: "🀄",
      user: { id: PLAYER.id, username: "player", name: "참가자" },
    },
    {
      emoji: "🍵",
      user: { id: `${DEMO_ID}guest`, username: "guest", name: "관객" },
    },
  ],
};

export const DEMO_NOTIFICATIONS = [
  {
    id: `${DEMO_ID}gift`,
    tour: "demo-notification-gift",
    type: "gift",
    content: "사회자님이 보낸 녹차 1개가 도착했습니다",
    read_at: null,
    created_at: minutesAgo(2),
    sender: HOST,
    related_post: null,
    related_use: {
      id: `${DEMO_ID}use-transfer`,
      item_name: "녹차",
      kind: "transfer" as const,
      qty: 1,
    },
  },
  {
    id: `${DEMO_ID}approved`,
    tour: "demo-notification-approved",
    type: "use_approved",
    content: "녹차 사용이 승인되었습니다",
    read_at: null,
    created_at: minutesAgo(8),
    sender: PLAYER,
    related_post: null,
    related_use: {
      id: `${DEMO_ID}use`,
      item_name: "녹차",
      kind: "use" as const,
      qty: 1,
    },
  },
  {
    id: `${DEMO_ID}reply`,
    tour: "demo-notification-reply",
    type: "reply",
    content: "참가자님이 답글을 작성했습니다",
    read_at: minutesAgo(10),
    created_at: minutesAgo(15),
    sender: PLAYER,
    related_post: {
      id: DEMO_POST.id,
      content: "잘 마시겠습니다! (자리에 앉아 패를 섞는다.)",
      author: PLAYER,
    },
    related_use: null,
  },
];

export const DEMO_SHOP_ITEM: ShopItem = {
  id: `${DEMO_ID}item`,
  name: "녹차",
  description: "몸이 따뜻해지는 한 잔. 사용하면 사라지는 소모품입니다.",
  priceAmount: 30,
  currencyId: `${DEMO_ID}coin`,
  currencyName: "코인",
  consumable: true,
  isUnique: false,
};

/** Use log entries, as uses:list answers them. */
export function demoUses(me: { name: string; username: string } | null) {
  const self = {
    id: `${DEMO_ID}me`,
    name: me?.name ?? "나",
    username: me?.username ?? "me",
    profile_picture_url: null,
  };
  return [
    {
      id: `${DEMO_ID}use`,
      kind: "use" as const,
      profile: self,
      target: null,
      item_name: "녹차",
      qty: 1,
      note: "(대국 전에 한 모금 마신다.)",
      comments: [],
      secret: false,
      hidden: false,
      consumed: true,
      status: "pending" as const,
      approved_at: null,
      created_at: minutesAgo(3),
    },
    {
      id: `${DEMO_ID}use-transfer`,
      kind: "transfer" as const,
      profile: HOST,
      target: self,
      item_name: "녹차",
      qty: 1,
      note: "좋은 대국 되세요!",
      comments: [],
      secret: false,
      hidden: false,
      consumed: false,
      status: "approved" as const,
      approved_at: minutesAgo(1),
      created_at: minutesAgo(2),
    },
  ];
}
