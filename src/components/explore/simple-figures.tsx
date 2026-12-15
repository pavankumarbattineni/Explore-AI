import { pressure, stratum } from "./strata";

/** Lines of "Name: rest". */
const rows = (text: string) =>
  text.split("\n").map((line) => {
    const at = line.indexOf(":");
    return { name: line.slice(0, at).trim(), rest: line.slice(at + 1).trim() };
  });

/** What happens, in order: each step one layer further down. */
export function Steps({ text }: { text: string }) {
  const steps = rows(text);
  return (
    <ol className="max-w-3xl overflow-hidden rounded-lg text-sm leading-normal">
      {steps.map(({ name, rest }, i) => {
        const depth = 1 + Math.round((i * 7) / Math.max(steps.length - 1, 7));
        return (
          <li key={name} style={stratum(depth)} className="stratum grid gap-x-6 gap-y-0.5 px-4 py-3 @2xl:grid-cols-[11rem_1fr]">
            <span className="font-strata text-base leading-snug" style={pressure(depth)}>{name}</span>
            <span className="self-center">{rest}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** A few quantities side by side. The first number of each line sets its length. */
export function Bars({ text }: { text: string }) {
  const all = rows(text);
  const title = all.find(({ name }) => name === "title")?.rest;
  const bars = all.filter(({ name }) => name !== "title").map((row) => ({ ...row, value: Number.parseFloat(row.rest.replaceAll(",", "")) }));
  const largest = Math.max(...bars.map(({ value }) => value));
  return (
    <figure className="max-w-3xl text-sm leading-normal">
      {title && <figcaption className="mb-3 font-semibold">{title}</figcaption>}
      <dl className="grid gap-2.5">
        {bars.map(({ name, rest, value }) => (
          <div key={name} className="grid gap-x-4 gap-y-1 @2xl:grid-cols-[13rem_1fr] @2xl:items-center">
            <dt>{name}</dt>
            <dd className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-5 min-w-px rounded-r-sm bg-[var(--depth-5)] dark:bg-[var(--depth-4)]" style={{ width: `${(value / largest) * 70}%` }} />
              <span className="tabular-nums">{rest}</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
