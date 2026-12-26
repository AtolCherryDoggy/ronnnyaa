import {
  Bell,
  Bookmark,
  Home,
  LayoutList,
  type LucideIcon,
  Megaphone,
  MessageCircle,
  PartyPopper,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  User,
  UserCheck,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import { useAuth } from "~/hooks/useAuth";
import { useCurrentInstance } from "~/hooks/useCurrentInstance";

interface NavItem {
  tour: string;
  to: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
  /** Left out where the right rail shows what the page is for. */
  narrowOnly?: boolean;
}

interface NavLinksProps {
  unreadCount: number;
  unreadMessageCount: number;
  /** The tablet's column of icons, without labels. */
  collapsed?: boolean;
  /** How the current page's row looks. */
  activeClass: string;
  onNavigate?: () => void;
}

/**
 * The menu's links (sidebar-nav, mobile-nav-drawer): the everyday pages as
 * rows, the rest as small icons in threes under a line. The shop is not
 * here: the coins above the menu lead to it (balance-pill).
 */
export function NavLinks({
  unreadCount,
  unreadMessageCount,
  collapsed = false,
  activeClass,
  onNavigate,
}: NavLinksProps) {
  const { pathname } = useLocation();
  const { currentProfile } = useAuth();
  const { isModerator } = useCurrentInstance();

  const main: NavItem[] = [
    { tour: "nav-home", to: "/", icon: Home, label: "홈" },
    {
      tour: "nav-notifications",
      to: "/notifications",
      icon: Bell,
      label: "알림",
      badge: unreadCount,
    },
    { tour: "nav-uses", to: "/uses", icon: ScrollText, label: "사용 로그" },
    {
      tour: "nav-announcements",
      to: "/announcements",
      icon: Megaphone,
      label: "공지사항",
    },
    {
      tour: "nav-messages",
      to: "/messages",
      icon: MessageCircle,
      label: "메시지",
      badge: unreadMessageCount,
    },
    { tour: "nav-boards", to: "/boards", icon: LayoutList, label: "게시판" },
  ];
  const more: NavItem[] = [
    {
      tour: "nav-bookmarks",
      to: "/bookmarks",
      icon: Bookmark,
      label: "북마크",
    },
    { tour: "nav-search", to: "/search", icon: Search, label: "검색" },
    { tour: "nav-profiles", to: "/profiles", icon: UserCheck, label: "멤버" },
    ...(currentProfile
      ? [
          {
            tour: "nav-profile",
            to: `/@${currentProfile.username}`,
            icon: User,
            label: "프로필",
          },
        ]
      : []),
    { tour: "nav-settings", to: "/settings", icon: Settings, label: "설정" },
    // The morning check-in is only on this page where there is no right rail.
    {
      tour: "nav-events",
      to: "/events",
      icon: PartyPopper,
      label: "이벤트",
      narrowOnly: true,
    },
    ...(isModerator
      ? [
          {
            tour: "nav-admin",
            to: "/admin",
            icon: ShieldCheck,
            label: "커뮤 관리",
          },
        ]
      : []),
  ];

  const link = (item: NavItem, small: boolean) => {
    const Icon = item.icon;
    const active =
      pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
    const shape = collapsed
      ? "justify-center px-3 py-2.5"
      : small
        ? "flex-col gap-1.5 px-1 py-2 text-xs"
        : "w-full gap-3.5 px-3.5 py-2.5 text-[0.9375rem]";
    const look = active
      ? `font-bold ${small ? "nav-active-tint" : activeClass}`
      : "text-foreground hover:bg-accent";
    return (
      <Link
        key={item.to}
        to={item.to}
        data-tour={item.tour}
        aria-current={active ? "page" : undefined}
        title={item.label}
        onClick={onNavigate}
        className={`flex items-center rounded-md tracking-tight transition-colors ${shape} ${look} ${
          item.narrowOnly ? "xl:hidden" : ""
        }`}
      >
        <span className="relative flex">
          <Icon className="h-5 w-5" strokeWidth={1.9} />
          {item.badge !== undefined && item.badge > 0 && (
            <span className="marsh-badge -top-2 -right-2">
              {item.badge > 99 ? "99+" : item.badge}
            </span>
          )}
        </span>
        {!collapsed && <span>{item.label}</span>}
      </Link>
    );
  };

  return (
    <>
      {main.map((item) => link(item, false))}
      <div
        className={`mt-2 border-t border-border pt-2 ${
          collapsed ? "flex flex-col" : "grid grid-cols-3 gap-1"
        }`}
      >
        {more.map((item) => link(item, true))}
      </div>
    </>
  );
}
