export interface Part {
  id: string;
  name: string;
  /** Thousands of tokens. */
  size: number;
}

/** Reading from the cache costs a tenth of reading afresh, as with most providers. */
export const CACHED_PRICE = 0.1;

/** What one more request costs when the text changes at `changed`; everything after that point is read again. */
export function requestCost(parts: Part[], changed: number, window: number) {
  const total = parts.reduce((sum, part) => sum + part.size, 0);
  const cached = parts.slice(0, changed).reduce((sum, part) => sum + part.size, 0);
  return { total, cached, left: window - total, cost: cached * CACHED_PRICE + (total - cached), full: total };
}
