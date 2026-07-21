"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny localStorage-backed wishlist store shared across the app,
 * no external state library. Syncs across tabs and components.
 */
const KEY = "pcn_wishlist";
const listeners = new Set<() => void>();

// Cached snapshot so useSyncExternalStore gets a referentially stable value
// (returning a fresh array each call causes an infinite render loop).
let cachedRaw = "[]";
let cachedList: string[] = [];

function read(): string[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = localStorage.getItem(KEY) || "[]";
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedList = JSON.parse(raw);
    } catch {
      cachedList = [];
    }
  }
  return cachedList;
}

function write(next: string[]) {
  localStorage.setItem(KEY, JSON.stringify(next));
  cachedRaw = JSON.stringify(next);
  cachedList = next;
  listeners.forEach((l) => l());
}

export function toggleWishlist(slug: string) {
  const cur = read();
  write(cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

const EMPTY: string[] = [];

export function useWishlist(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function useIsWishlisted(slug: string): boolean {
  const list = useWishlist();
  return list.includes(slug);
}
