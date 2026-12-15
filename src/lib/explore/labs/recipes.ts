export interface RecipeStage {
  name: string;
  data: string;
  aim: string;
}

export interface Recipe {
  value: string;
  label: string;
  year: number;
  stages: RecipeStage[];
  about: string;
}

/** Figures from the papers named in `about`. */
export const RECIPES: Recipe[] = [
  {
    value: "instructgpt",
    label: "InstructGPT",
    year: 2022,
    about: "The pattern that led to ChatGPT. People write examples and rank answers.",
    stages: [
      { name: "Pretraining", data: "Text from the web and books (GPT-3)", aim: "Predict the next token" },
      { name: "Examples", data: "About 13,000 questions with answers written by people", aim: "Copy good answers" },
      { name: "Reward model", data: "About 33,000 questions with ranked answers", aim: "Predict which answer people prefer" },
      { name: "PPO", data: "About 31,000 questions, without answers", aim: "Write what the reward model likes, without drifting far" },
    ],
  },
  {
    value: "constitutional",
    label: "Constitutional AI",
    year: 2022,
    about: "A list of written principles replaces most of the human judgements on harm.",
    stages: [
      { name: "Helpful model", data: "Preferences from people, on helpfulness", aim: "Answer usefully" },
      { name: "Criticise and revise", data: "Its own answers, rewritten by itself to fit the principles", aim: "Copy the better version" },
      { name: "AI feedback", data: "Pairs judged by a model according to the principles", aim: "Predict which answer fits them better" },
      { name: "PPO", data: "Questions, scored by that judge", aim: "Be harmless without being evasive" },
    ],
  },
  {
    value: "tulu3",
    label: "Tülu 3",
    year: 2024,
    about: "Fully open: data, code and weights are all published, so anybody can repeat it.",
    stages: [
      { name: "Pretraining", data: "An open-weight base model (Llama 3.1)", aim: "Predict the next token" },
      { name: "Examples", data: "About 940,000 questions with answers, for many skills", aim: "Copy good answers" },
      { name: "DPO", data: "Several hundred thousand pairs, judged by a model", aim: "Raise the better, lower the worse answer" },
      { name: "Checkable rewards", data: "Maths and precise instructions, checked by a program", aim: "Be right, not only pleasant" },
    ],
  },
  {
    value: "r1",
    label: "DeepSeek-R1",
    year: 2025,
    about: "Reinforcement learning in the leading part. R1-Zero even left out the first examples and learned to reason all the same.",
    stages: [
      { name: "Pretraining", data: "DeepSeek-V3, 14.8 trillion tokens", aim: "Predict the next token" },
      { name: "A cold start", data: "A few thousand readable chains of thought", aim: "Think in a readable form" },
      { name: "GRPO", data: "Maths and programs, checked by rules", aim: "Reach the right result" },
      { name: "More examples", data: "About 800,000 of its own best answers, 600,000 of them reasoning", aim: "Carry the skill over to everything else" },
      { name: "GRPO again", data: "Checkable tasks and preferences mixed", aim: "Right, helpful and harmless" },
    ],
  },
];
