import type { FeatureStatus, Openness, ToolStatus } from "./types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2025-01-20" -> "20 January 2025", "2025-01" -> "January 2025", "2025" -> "2025". */
export function formatDay(date: string): string {
  const [year, month, day] = date.split("-");
  if (!month) return year;
  const name = MONTHS[Number(month) - 1];
  return day ? `${Number(day)} ${name} ${year}` : `${name} ${year}`;
}

/** 2_800_000_000_000 -> "2.8T". */
export function formatCount(value: number): string {
  for (const [size, unit] of [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]] as const) {
    if (value >= size) return `${Number((value / size).toPrecision(3))}${unit}`;
  }
  return String(value);
}

/** 5e26 -> "5 × 10²⁶". */
export function formatPower(value: number): string {
  const [digits, power] = value.toExponential(1).split("e");
  return `${Number(digits)} × 10${[...String(Number(power))].map((digit) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(digit)]).join("")}`;
}

export const STATUS_LABELS: Record<ToolStatus, string> = {
  active: "Active",
  maintenance: "Maintenance only",
  superseded: "Replaced",
  archived: "Archived",
  retired: "Shut down",
  historical: "Historical",
};

export const FEATURE_STATUS_LABELS: Record<FeatureStatus, string> = {
  available: "Available",
  rolling: "Arriving gradually",
  beta: "Beta",
  preview: "Preview",
  ending: "Being retired",
  ended: "Ended",
};

export const OPENNESS_LABELS: Record<Openness, string> = {
  "open-source": "Open source",
  "open-core": "Open core",
  "source-available": "Source available",
  proprietary: "Proprietary",
  "open-standard": "Open standard",
  "open-data": "Open data",
  unclear: "Licence unclear",
};

export const OPENNESS_MEANING: Record<Openness, string> = {
  "open-source": "You can use, change and share it under its licence.",
  "open-core": "The base is open source. Some parts are paid or have another licence.",
  "source-available": "You can read the code, but the licence limits how you may use it.",
  proprietary: "A closed product or service.",
  "open-standard": "A public specification that anyone can implement.",
  "open-data": "Free data that anyone can use.",
  unclear: "We found no clear licence. Check before you use it.",
};

export const ACCESS_LABELS: Record<string, string> = {
  open: "Open weights",
  "open-restricted": "Open weights, restricted use",
  "open-noncommercial": "Open weights, non-commercial",
  api: "API only",
  hosted: "Hosted only",
  limited: "Limited access",
  unreleased: "Not released",
  unknown: "Not recorded",
};

/** "text-to-speech" -> "Text to speech". */
export const sentence = (id: string) => {
  const words = id.replaceAll("-", " ").replace(/\brl\b/, "RL");
  return words[0].toUpperCase() + words.slice(1);
};

/** 95 -> "1 h 35 min". */
export const formatMinutes = (minutes: number) =>
  [minutes >= 60 && `${Math.floor(minutes / 60)} h`, minutes % 60 && `${minutes % 60} min`].filter(Boolean).join(" ");

/** What a list of changes calls its kinds. */
export const UPDATE_KINDS: Record<string, string> = { model: "Models", tool: "Tools and assistants", protocol: "Protocols", policy: "Policy and safety", research: "Research" };

/** "Pages and Space" -> "pages-and-space", a heading's place on its page. */
export const anchorOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
