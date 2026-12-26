import { Bell, Home, LayoutGrid, Megaphone, MessageCircle } from "lucide-react";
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
    { tour: "nav-boards", to: "/boards", icon: LayoutGrid, label: "게시판" },
    {
      tour: "nav-announcements",
      to: "/announcements",
      icon: Megaphone,
      label: "공지",
    },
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-3 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2">
      <div className="hand mx-auto flex items-center justify-around h-[60px] max-w-[480px] rounded-lg bg-card border-[1.5px] border-[var(--frame)] px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActivePath(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              data-tour={item.tour}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className="relative flex items-center justify-center flex-1 h-11 mx-0.5"
            >
              <div className="relative">
                <span className="tile tile-icon">
                  <Icon strokeWidth={active ? 2.4 : 2.1} />
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <div className="marsh-badge">
                    <span>{item.badge > 99 ? "99+" : item.badge}</span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
