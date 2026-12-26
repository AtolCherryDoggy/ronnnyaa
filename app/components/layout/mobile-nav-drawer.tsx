import { LogOut, Menu, MessagesSquare, PenSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BalancePill } from "~/components/balance-pill";
import { MENU_EVENT } from "~/components/onboarding-tour";
import { ProfileSwitcher } from "~/components/profile-switcher";
import { ThemeToggle } from "~/components/ThemeToggle";
import { Button } from "~/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "~/components/ui/sheet";
import { useAuth } from "~/hooks/useAuth";
import { NavLinks } from "./nav-links";

interface MobileNavDrawerProps {
  communityName: string;
  unreadCount: number;
  unreadMessageCount: number;
}

export function MobileNavDrawer({
  communityName,
  unreadCount,
  unreadMessageCount,
}: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);
  // The first-visit tour opens and closes the menu to show what is in it.
  useEffect(() => {
    const onMenu = (e: Event) => setOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(MENU_EVENT, onMenu);
    return () => window.removeEventListener(MENU_EVENT, onMenu);
  }, []);
  const { logout } = useAuth();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-tour="menu"
        className="p-2 -ml-2 rounded-full text-foreground hover:bg-accent/60 transition-colors"
        aria-label="메뉴 열기"
      >
        <Menu className="h-5 w-5" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className="w-[18.125rem] p-0 border-r border-border/70 bg-sidebar"
          // The tour's own buttons sit outside the menu; using them keeps it open.
          onInteractOutside={(e) => {
            if ((e.target as Element | null)?.closest?.(".tour-root"))
              e.preventDefault();
          }}
        >
          <SheetTitle className="sr-only">메뉴</SheetTitle>
          <div
            data-tour-scope="menu"
            className="flex flex-col h-full py-3 px-3"
          >
            {/* Community Logo/Name */}
            <div className="flex items-center gap-3 py-3 px-2">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                aria-label="홈"
                className="bg-logo relative w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-marsh"
              >
                <MessagesSquare
                  className="h-5 w-5 text-primary-foreground"
                  strokeWidth={1.75}
                />
              </Link>
              <h2 className="community-title font-display font-bold text-2xl leading-snug tracking-tight min-w-0">
                {communityName || "커뮹"}
              </h2>
            </div>

            {/* Profile Switcher */}
            <div data-tour="profile-switcher" className="mt-2 px-2">
              <ProfileSwitcher compact={false} />
            </div>

            {/* Balance Pill */}
            <div data-tour="balance" className="mt-2 px-2">
              <BalancePill onNavigate={() => setOpen(false)} />
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1 mt-4 flex-1 overflow-y-auto overflow-x-hidden">
              <NavLinks
                unreadCount={unreadCount}
                unreadMessageCount={unreadMessageCount}
                activeClass="nav-active-tint"
                onNavigate={() => setOpen(false)}
              />

              {/* Compose Button */}
              <Link
                to="/"
                state={{ compose: true }}
                onClick={() => {
                  setOpen(false);
                  window.scrollTo({ top: 0 });
                }}
                className="mt-4"
              >
                <Button className="w-full py-3 text-[0.9375rem]" size="lg">
                  <PenSquare className="h-5 w-5" />새 글
                </Button>
              </Link>
            </nav>

            {/* Bottom Section */}
            <div className="flex items-center justify-between py-3">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-full transition-colors"
                title="로그아웃"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>로그아웃</span>
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
