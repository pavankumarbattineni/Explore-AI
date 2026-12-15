import type { CSSProperties } from "react";

/** Colour and ink of a layer, 1 (surface) to 8 (floor). Use with className "stratum". */
export const stratum = (depth: number): CSSProperties =>
  ({
    "--stratum": `var(--depth-${depth})`,
    "--stratum-ink": depth <= 4 ? "var(--depth-ink)" : "#ffffff",
  }) as CSSProperties;

/** Letter width for a layer: 125% at the surface, 62% at the floor. */
export const pressure = (depth: number): CSSProperties => ({ fontStretch: `${Math.round(125 - (depth - 1) * 9)}%` });
