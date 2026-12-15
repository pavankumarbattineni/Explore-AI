/** f = (x + y) · z, forwards and then backwards. */
export function passes(x: number, y: number, z: number) {
  const q = x + y;
  const f = q * z;
  // Multiplying swaps the values; adding passes the gradient on unchanged.
  const dq = z;
  return { q, f, dq, dx: dq, dy: dq, dz: q };
}
