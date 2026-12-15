import Link from "next/link";

import { topicById } from "@/lib/explore/content";
import { stratum } from "./strata";

const Bar = ({ size, label }: { size: number; label: string }) => (
  <span className="flex items-center gap-2">
    <span className="w-12 shrink-0">{label}</span>
    <span className="h-3 rounded-r-sm bg-current" style={{ width: `${size}%` }} />
  </span>
);
const Cells = ({ values, columns }: { values: number[]; columns: number }) => (
  <span className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
    {values.map((value, i) => <span key={i} className="h-4 bg-current" style={{ opacity: value }} />)}
  </span>
);

/** What the sentence "The cup fell" looks like at each stage inside a model. */
const STEPS: { topic: string; verb: string; look: React.ReactNode }[] = [
  {
    topic: "tokenization",
    verb: "Cut it up",
    look: (
      <span className="flex flex-wrap gap-1 font-mono text-[0.9375rem]">
        {["The", " cup", " fell"].map((piece) => <span key={piece} className="rounded-sm bg-black/12 px-1.5 py-0.5 whitespace-pre">{piece}</span>)}
      </span>
    ),
  },
  { topic: "embeddings", verb: "Turn pieces into numbers", look: <Cells columns={8} values={[0.9, 0.3, 0.5, 0.15, 0.7, 0.4, 0.2, 0.8, 0.2, 0.8, 0.35, 0.9, 0.1, 0.6, 0.75, 0.3, 0.5, 0.2, 0.85, 0.4, 0.6, 0.15, 0.9, 0.5]} /> },
  { topic: "attention", verb: "Let them listen to each other", look: <span className="flex flex-col gap-1"><Bar label="The" size={8} /><Bar label="cup" size={68} /><Bar label="fell" size={22} /></span> },
  {
    topic: "transformer",
    verb: "Repeat, dozens of times",
    look: <span className="flex flex-col gap-1">{[1, 0.85, 0.7, 0.55, 0.4, 0.3].map((value) => <span key={value} className="h-1.5 rounded-sm bg-current" style={{ opacity: value }} />)}</span>,
  },
  { topic: "next-token-prediction", verb: "Guess what comes next", look: <span className="flex flex-col gap-1"><Bar label="off" size={62} /><Bar label="and" size={30} /><Bar label="." size={18} /></span> },
  { topic: "decoding", verb: "Choose one", look: <span className="font-serif text-xl">The cup fell <strong className="rounded-sm bg-white px-1.5 text-[var(--depth-ink)]">off</strong></span> },
  { topic: "kv-cache", verb: "Remember, and go again", look: <Cells columns={6} values={[0.85, 0.85, 0.85, 0.85, 1, 0.15, 0.85, 0.85, 0.85, 0.85, 1, 0.15, 0.85, 0.85, 0.85, 0.85, 1, 0.15]} /> },
];

/** The seven topics of how a language model works, as the steps they are. */
export function TokenDescent() {
  return (
    <ol className="grid @5xl:grid-cols-7">
      {STEPS.map(({ topic, verb, look }, i) => (
        <li key={topic} className="flex">
          <Link
            href={`/explore/topics/${topic}`}
            style={stratum(i + 1)}
            className="stratum group grid w-full grid-cols-[1fr_9rem] items-center gap-x-5 px-4 py-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset @3xl:px-6 @5xl:flex @5xl:flex-col @5xl:items-stretch @5xl:px-4 @5xl:pt-6 @5xl:pb-8"
          >
            <span className="@5xl:min-h-28">
              <span className="font-strata block text-xl leading-tight decoration-2 underline-offset-4 group-hover:underline">{verb}</span>
              <span className="mt-1.5 block text-[0.8125rem] leading-snug">{topicById.get(topic)!.title.replaceAll("-p", "\u2011p")}</span>
            </span>
            <span aria-hidden="true" className="block text-[0.8125rem] @5xl:mt-6 @5xl:min-h-20">{look}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
