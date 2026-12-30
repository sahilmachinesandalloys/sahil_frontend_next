import { useSyncExternalStore } from "react";

const EMPTY: string[] = [];

/** A list of ids kept in this browser and shared by every component that reads it. */
export function createStoredList(key: string) {
  const listeners = new Set<() => void>();
  let ids: string[] | null = null;

  const read = (): string[] => {
    if (ids) return ids;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      ids = Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string") : EMPTY;
    } catch {
      ids = EMPTY;
    }
    return ids;
  };

  const update = (change: (current: string[]) => string[]) => {
    ids = change(read());
    try {
      localStorage.setItem(key, JSON.stringify(ids));
    } catch {
      // Private browsing: the list still works until the page is closed.
    }
    listeners.forEach((notify) => notify());
  };

  const subscribe = (notify: () => void) => {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  };

  return { update, useList: () => useSyncExternalStore(subscribe, read, () => EMPTY) };
}
