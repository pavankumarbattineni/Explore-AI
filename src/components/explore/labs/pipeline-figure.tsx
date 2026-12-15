"use client";

import { useState } from "react";

import { stratum } from "../strata";
import { LabFrame } from "./parts";

const STAGES = [
  { id: "pretrained", label: "Pretraining", depth: 8, answer: "A bus leaves at 09:10 and takes 1 h 25 min. When does it arrive? A ship leaves at noon and takes …", about: "It continues the text. On the web, a question like this is often followed by more questions." },
  { id: "sft", label: "Supervised fine-tuning", depth: 6, answer: "The train arrives at 17:15.", about: "It has learned that a question gets an answer. The form is right, the sum is not." },
  { id: "preference", label: "Preference training", depth: 4, answer: "The train arrives at 17:15, 2 hours and 50 minutes after it leaves. Shall I look for an earlier one?", about: "Clearer and friendlier, as people prefer. But a pleasant answer can still be wrong." },
  { id: "rl", label: "Reinforcement learning", depth: 2, answer: "14:35 plus 3 hours is 17:35. Take off 10 minutes: the train arrives at 17:25.", about: "Answers were checked automatically, so working it out step by step paid off." },
];

/** The same question after each stage of training; the first stage is the lowest layer. */
export function PipelineFigure() {
  const [active, setActive] = useState("pretrained");
  const stage = STAGES.find(({ id }) => id === active)!;
  return (
    <LabFrame title="One question, after each stage" note="Invented answers, to show what each stage changes. Real models differ from run to run.">
      <p className="rounded-md bg-muted px-3 py-2.5 text-[0.9375rem]">A train leaves at 14:35 and takes 2 h 50 min. When does it arrive?</p>
      <div className="mt-4 grid gap-5 @2xl:grid-cols-[15rem_1fr]">
        <div className="flex flex-col overflow-hidden rounded-md" role="group" aria-label="Stage of training, last stage on top">
          {STAGES.toReversed().map(({ id, label, depth }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === active}
              onClick={() => setActive(id)}
              style={stratum(depth)}
              className="stratum flex min-h-12 items-center gap-2.5 px-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-pressed:font-semibold"
            >
              <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${id === active ? "bg-highlight ring-2 ring-white" : "border border-current"}`} />
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-36">
          <p className="font-serif text-lg leading-relaxed">{stage.answer}</p>
          <p className="mt-3 max-w-prose text-muted-foreground">{stage.about}</p>
        </div>
      </div>
    </LabFrame>
  );
}
