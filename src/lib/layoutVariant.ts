"use client";

import { useSyncExternalStore } from "react";

/**
 * Opt-1 — node 322:18276: 102px labelled rail, server rail always mounted.
 * Opt-2 — node 428:7747: 72px icon rail that widens on hover, server rail slides in for /cloud.
 * Opt-3 — node 428:8321: one sidebar whose section dropdown swaps the menu below it.
 */
export type LayoutVariant = "opt1" | "opt2" | "opt3";

const STORAGE_KEY = "cloudbt:layout-variant";
const listeners = new Set<() => void>();
let cached: LayoutVariant | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): LayoutVariant {
  if (cached) return cached;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    cached = stored === "opt2" || stored === "opt3" ? stored : "opt1";
  } catch {
    cached = "opt1";
  }
  return cached;
}

function getServerSnapshot(): LayoutVariant {
  return "opt1";
}

export function setLayoutVariant(variant: LayoutVariant) {
  cached = variant;
  try {
    window.localStorage.setItem(STORAGE_KEY, variant);
  } catch {
    // Private mode / storage disabled — the choice just won't persist.
  }
  for (const listener of listeners) listener();
}

export function useLayoutVariant() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
