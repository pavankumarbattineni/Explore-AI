const WIDTH = 440;
const LEFT = 46;
const RIGHT = 12;
const TOP = 12;

interface ChartProps {
  /** What the picture says, for people who can't see it. */
  label: string;
  x: readonly [number, number];
  y: readonly [number, number];
  xTicks: readonly { at: number; label: string }[];
  yTicks: readonly { at: number; label: string }[];
  xTitle?: string;
  height?: number;
  children: (sx: (value: number) => number, sy: (value: number) => number) => React.ReactNode;
}

/** Axes and gridlines for the labs' small charts. */
export function Chart({ label, x, y, xTicks, yTicks, xTitle, height = 230, children }: ChartProps) {
  const bottom = height - (xTitle ? 46 : 26);
  const sx = (value: number) => LEFT + ((value - x[0]) / (x[1] - x[0])) * (WIDTH - LEFT - RIGHT);
  const sy = (value: number) => TOP + (1 - (value - y[0]) / (y[1] - y[0])) * (bottom - TOP);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} className="block w-full max-w-2xl text-muted-foreground" role="img" aria-label={label}>
      {yTicks.map((tick) => (
        <g key={tick.at}>
          <line x1={LEFT} x2={WIDTH - RIGHT} y1={sy(tick.at)} y2={sy(tick.at)} stroke="var(--border)" />
          <text x={LEFT - 8} y={sy(tick.at) + 4.5} textAnchor="end" fontSize="14" fill="currentColor">{tick.label}</text>
        </g>
      ))}
      {xTicks.map((tick) => (
        <text key={tick.at} x={sx(tick.at)} y={bottom + 19} textAnchor={tick.at === x[1] ? "end" : "middle"} fontSize="14" fill="currentColor">{tick.label}</text>
      ))}
      {xTitle && <text x={(LEFT + WIDTH - RIGHT) / 2} y={height - 6} textAnchor="middle" fontSize="14" fill="currentColor">{xTitle}</text>}
      {children(sx, sy)}
    </svg>
  );
}

export const linePath = (list: readonly (readonly [number, number])[]) => list.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/** Where the reader is on the curve. */
export function Marker({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="6" fill="var(--highlight)" stroke="var(--card)" strokeWidth="2" />;
}
