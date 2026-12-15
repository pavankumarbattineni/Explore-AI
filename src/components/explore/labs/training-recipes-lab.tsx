"use client";

import { useState } from "react";

import { RECIPES } from "@/lib/explore/labs/recipes";
import { stratum } from "../strata";
import { Choice, LabFrame } from "./parts";

/** The stages of four published recipes, first stage on top. */
export function TrainingRecipesLab() {
  const [value, setValue] = useState("instructgpt");
  const recipe = RECIPES.find((item) => item.value === value)!;
  return (
    <LabFrame title="From raw text to an assistant" note="Figures from the published reports, rounded. Every later stage needs far less data than the first.">
      <Choice label="Recipe" value={value} options={RECIPES} onChange={setValue} />
      <p className="mt-4" aria-live="polite"><strong className="font-semibold">{recipe.year}.</strong> {recipe.about}</p>
      <ol className="mt-4 overflow-hidden rounded-md">
        {recipe.stages.map(({ name, data, aim }, i) => (
          <li key={`${value}-${i}`} style={stratum(i + 2)} className="stratum grid gap-x-5 gap-y-1 px-4 py-3 @xl:grid-cols-[11rem_1fr_1fr]">
            <span className="font-semibold">{i + 1}. {name}</span>
            <span>{data}</span>
            <span>{aim}</span>
          </li>
        ))}
      </ol>
    </LabFrame>
  );
}
