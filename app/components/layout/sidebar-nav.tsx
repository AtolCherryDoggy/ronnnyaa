import { LogOut, MessagesSquare, PenSquare } from "lucide-react";
import { Link } from "react-router";
import { BalancePill } from "~/components/balance-pill";
import { ProfileSwitcher } from "~/components/profile-switcher";
import { ThemeToggle } from "~/components/ThemeToggle";
import { Button } from "~/components/ui/button";
import { useAuth } from "~/hooks/useAuth";
import { NavLinks } from "./nav-links";

interface SidebarNavProps {
  communityName: string;
  unreadCount: number;
  unreadMessageCount: number;
  collapsed?: boolean;
}

export function SidebarNav({
  communityName,
  unreadCount,
  unreadMessageCount,
  collapsed = false,
}: SidebarNavProps) {
  const { logout } = useAuth();

  return (
    <aside
      className={`flex flex-col ${collapsed ? "w-full items-center" : "w-full"} py-3 px-3`}
    >
      {/* Community Logo/Name */}
      <div
        className={`flex items-center ${collapsed ? "justify-center" : "gap-3"} py-3 px-2`}
      >
        <Link
          to="/"
          aria-label="홈"
          className="bg-logo relative w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-marsh transition-transform duration-300 hover:rotate-[-6deg] hover:scale-105"
        >
          <MessagesSquare
            className="h-5 w-5 text-primary-foreground"
            strokeWidth={1.75}
          />
        </Link>
        {!collapsed && (
          <h1 className="community-title font-display font-bold text-2xl leading-snug tracking-tight min-w-0">
            {communityName || "커뮹"}
          </h1>
        )}
      </div>

      {/* Profile Switcher */}
      <div
        data-tour="profile-switcher"
        className={`${collapsed ? "mt-2" : "mt-3 px-1"}`}
      >
        <ProfileSwitcher compact={collapsed} />
      </div>

      {/* Balance Pill (the way to the shop) */}
      <div
        data-tour="balance"
        className={`mt-3 ${collapsed ? "flex justify-center" : "px-1"}`}
      >
        <BalancePill compact={collapsed} />
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col mt-4 flex-1 overflow-y-auto overflow-x-hidden">
        <NavLinks
          unreadCount={unreadCount}
          unreadMessageCount={unreadMessageCount}
          collapsed={collapsed}
          activeClass="nav-active-block text-primary-foreground"
        />

        {/* Compose Button */}
        <Link to="/" className="mt-4 pb-2">
          <Button
            className={`tile-edge ${collapsed ? "w-12 h-12 p-0" : "w-full py-3 text-[0.9375rem]"}`}
            size={collapsed ? "icon" : "lg"}
          >
            <PenSquare className={collapsed ? "h-5 w-5" : "h-5 w-5"} />
            {!collapsed && "새 글"}
          </Button>
        </Link>
      </nav>

      {/* Bottom Section */}
      <div
        className={`flex ${collapsed ? "flex-col items-center gap-2" : "items-center justify-between"} py-3`}
      >
        <ThemeToggle />
        {!collapsed && (
          <button
            type="button"
            onClick={() => logout()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-full transition-colors"
            title="로그아웃"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>로그아웃</span>
          </button>
        )}
      </div>
    </aside>
  );
}
