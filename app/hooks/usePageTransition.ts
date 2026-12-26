import { type RefObject, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * On moving to another page, what is inside `target` fades in while rising a
 * little. The block itself stays still, so the photo behind never shows
 * through. Skipped for those who ask for less motion.
 */
export function usePageTransition(target: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation();
  const previous = useRef<string | null>(null);

  // Before paint, so the new page never shows for a frame first.
  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = pathname;
    if (from === null || from === pathname) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = Array.from(target.current?.children ?? [], (child) =>
      child.animate(
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 230, easing: "cubic-bezier(.2,.8,.2,1)" },
      ),
    );
    return () => {
      for (const animation of animations) animation.cancel();
    };
  }, [pathname, target]);
}
