"use client";

import { useSyncExternalStore } from "react";
import {
  BREAKPOINTS,
  type BreakpointKey,
} from "@/packages/configs/styles.config";

/**
 * useBreakpoints
 * --------------------------------------------------------------
 * Reads the *actual* viewport against the same breakpoint values
 * Tailwind uses (see config.styles.ts), so JS-driven logic (e.g.
 * "only render this on desktop") never disagrees with your CSS.
 *
 * Uses `useSyncExternalStore` (not useState+useEffect) so it's
 * safe under React 19 concurrent rendering and never causes a
 * hydration-mismatch flash.
 *
 * Usage:
 *   const { isMd, isLg, active } = useBreakpoints();
 *   if (isLg) { ... }
 */

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getWidthSnapshot() {
  return window.innerWidth;
}

// SSR fallback — treat as smallest breakpoint until hydrated on the client.
function getServerSnapshot() {
  return 0;
}

export function useBreakpoints() {
  const width = useSyncExternalStore(
    subscribe,
    getWidthSnapshot,
    getServerSnapshot,
  );

  const matches = (Object.keys(BREAKPOINTS) as BreakpointKey[]).reduce(
    (acc, key) => {
      acc[key] = width >= BREAKPOINTS[key];
      return acc;
    },
    {} as Record<BreakpointKey, boolean>,
  );

  // The largest breakpoint whose min-width the current viewport satisfies.
  const active: BreakpointKey | "base" =
    (Object.keys(BREAKPOINTS) as BreakpointKey[])
      .filter((key) => matches[key])
      .sort((a, b) => BREAKPOINTS[b] - BREAKPOINTS[a])[0] ?? "base";

  return {
    width,
    isSm: matches.sm,
    isMd: matches.md,
    isLg: matches.lg,
    isXl: matches.xl,
    is2xl: matches["2xl"],
    active,
  };
}
