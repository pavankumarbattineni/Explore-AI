"use client";

import { useMemo, useSyncExternalStore } from "react";

/** What the reader has ticked off. Kept in this browser only, never sent anywhere. */
const TOPICS = "explore-read";
const SKILLS = "explore-skills";
const CHANGED = "explore:read";

const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "";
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

function useTicked(key: string) {
  const stored = useSyncExternalStore(subscribe, () => read(key), () => "");
  const ticked = useMemo(() => new Set(stored.split(",").filter(Boolean)), [stored]);
  const toggle = (id: string) => {
    // From storage, not from the last render: two quick presses must both count.
    const next = new Set(read(key).split(",").filter(Boolean));
    if (!next.delete(id)) next.add(id);
    try {
      localStorage.setItem(key, [...next].join(","));
    } catch {
      return;
    }
    window.dispatchEvent(new Event(CHANGED));
  };
  return { ticked, toggle };
}

export function useReadTopics() {
  const { ticked, toggle } = useTicked(TOPICS);
  return { topics: ticked, toggle };
}

/** Skills ticked on any roadmap count on all of them. */
export function useKnownSkills() {
  const { ticked, toggle } = useTicked(SKILLS);
  return { known: ticked, toggle };
}
