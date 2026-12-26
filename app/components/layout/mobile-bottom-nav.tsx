import {
  Bell,
  Home,
  MessageCircle,
  PartyPopper,
  ScrollText,
} from "lucide-react";
import { Link, useLocation } from "react-router";

interface MobileBottomNavProps {
  unreadCount: number;
  unreadMessageCount: number;
}

export function MobileBottomNav({
  unreadCount,
  unreadMessageCount,
}: MobileBottomNavProps) {
  const location = useLocation();

  const isActivePath = (path: string) =>
    location.pathname === path ||
    (path === "/" && location.pathname === "/") ||
    (path !== "/" && location.pathname.startsWith(path));

  const navItems = [
    { tour: "nav-home", to: "/", icon: Home, label: "홈" },
    { tour: "nav-uses", to: "/uses", icon: ScrollText, label: "사용 로그" },
    { tour: "nav-events", to: "/events", icon: PartyPopper, label: "이벤트" },
    {
      tour: "nav-notifications",
      to: "/notifications",
      icon: Bell,
      label: "알림",
      badge: unreadCount,
    },
    {
      tour: "nav-messages",
      to: "/messages",
      icon: MessageCircle,
      label: "메시지",
      badge: unreadMessageCount,
    },
  ];

  return (
    <nav className="hand-bar fixed bottom-0 left-0 right-0 z-[44] flex md:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = isActivePath(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            data-tour={item.tour}
            aria-current={active ? "page" : undefined}
            className="flex flex-1 flex-col items-center justify-center gap-1.5"
          >
            <span className="relative flex">
              <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.9} />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="marsh-badge -top-1.5 -right-2">
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              )}
            </span>
            <span className="text-[0.6875rem] font-medium leading-none tracking-tight">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
