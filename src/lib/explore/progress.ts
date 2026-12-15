"use client";

import { useMemo, useSyncExternalStore } from "react";

/** Topics the reader has ticked off. Kept in this browser only, never sent anywhere. */
const KEY = "explore-read";
const CHANGED = "explore:read";

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    // Storage is blocked: nothing is remembered.
    return "";
  }
};
const subscribe = (onChange: () => void) => {
  // "storage" tells the other tabs, CHANGED this one.
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
};

export function useReadTopics() {
  const stored = useSyncExternalStore(subscribe, read, () => "");
  const topics = useMemo(() => new Set(stored.split(",").filter(Boolean)), [stored]);
  const toggle = (id: string) => {
    const next = new Set(topics);
    if (!next.delete(id)) next.add(id);
    try {
      localStorage.setItem(KEY, [...next].join(","));
    } catch {
      return;
    }
    window.dispatchEvent(new Event(CHANGED));
  };
  return { topics, toggle };
}
