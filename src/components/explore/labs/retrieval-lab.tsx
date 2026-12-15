"use client";

import { useState } from "react";

import { keywordScores, meaningScores, merge, PASSAGES, QUESTIONS, ranking } from "@/lib/explore/labs/search";
import { cn } from "@/lib/utils";
import { Choice, LabFrame } from "./parts";

function Results({ title, scores, right, digits }: { title: string; scores: number[]; right: string; digits: number }) {
  const order = ranking(scores);
  return (
    <div>
      <h4 className="mb-2 font-semibold">{title}</h4>
      {order.length === 0 && <p className="text-muted-foreground">Nothing found.</p>}
      <ol className="flex flex-col gap-1.5">
        {order.slice(0, 3).map((index, place) => {
          const answer = PASSAGES[index].id === right;
          return (
            <li key={index} className={cn("rounded-md border-l-[3px] bg-muted px-3 py-2", answer ? "border-[var(--sage-text)]" : "border-transparent")}>
              <span className="flex justify-between gap-2 text-[0.8125rem] text-muted-foreground tabular-nums">
                <span>{place + 1}.{answer && " ✓ the answer"}</span>
                <span>{scores[index].toFixed(digits)}</span>
              </span>
              {PASSAGES[index].text}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The same question, asked of two kinds of search and of both together. */
export function RetrievalLab() {
  const [question, setQuestion] = useState<(typeof QUESTIONS)[number]["value"]>("money");
  const { label, right, says } = QUESTIONS.find(({ value }) => value === question)!;
  const keyword = keywordScores(label, PASSAGES);
  const meaning = meaningScores(label, PASSAGES);

  return (
    <LabFrame title="Why did search miss the answer?" note="Ten short passages. The keyword search is real BM25. The search by meaning uses a small hand-made list of related words in place of an embedding model.">
      <Choice label="Question" value={question} options={QUESTIONS} onChange={setQuestion} />
      <div className="mt-5 grid gap-5 @2xl:grid-cols-3">
        <Results title="By keywords" scores={keyword} right={right} digits={2} />
        <Results title="By meaning" scores={meaning} right={right} digits={2} />
        <Results title="Merged by rank" scores={merge([ranking(keyword), ranking(meaning)], PASSAGES.length)} right={right} digits={4} />
      </div>
      <p className="mt-4" aria-live="polite">{says}</p>
    </LabFrame>
  );
}
