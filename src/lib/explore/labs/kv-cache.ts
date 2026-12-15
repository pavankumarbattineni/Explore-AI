export interface CacheShape {
  layers: number;
  /** Heads that have their own keys and values (fewer than query heads when shared). */
  kvHeads: number;
  headSize: number;
  tokens: number;
  requests: number;
  bits: number;
}

/** Keys and values (2) for every layer, key-value head, token and request. */
export const cacheBytes = ({ layers, kvHeads, headSize, tokens, requests, bits }: CacheShape): number =>
  (2 * layers * kvHeads * headSize * tokens * requests * bits) / 8;

export const GIB = 2 ** 30;

export function formatBytes(bytes: number): string {
  const gib = bytes / GIB;
  if (gib >= 1) return `${gib >= 100 ? Math.round(gib).toLocaleString("en") : Number(gib.toFixed(1))} GiB`;
  return `${Math.round(bytes / 2 ** 20)} MiB`;
}
