import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (fn: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
};

/** Like Motion's useReducedMotion, but it also updates when the setting changes while the page is open. False on a server. */
export const useReducedMotionLive = () =>
  useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
