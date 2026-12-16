# plain
Imagine briefing a brilliant new colleague. They've read nearly everything, but they don't know your company, your customers or what you're planning. "Write something about the product" will disappoint you both. "Write three sentences for our newsletter, for parents, friendly and without technical terms, here are the facts" will probably work.

**Prompt engineering** is nothing other than good briefing. You say what you want, for whom, with which material and in what form. You show an example. You say what should happen when something is unclear.

In the early days people traded magic phrases. Promise the model a tip! Threaten it! With today's models that brings little. What has stayed is clear thinking: those who can't say what they want don't get it, from people or from machines.
# how
### The building blocks of a good prompt
| Block | Example |
|---|---|
| **Goal and reason** | "Summarise this so that a busy manager can decide" |
| **Context** | Audience, background, what has already been tried |
| **Material** | The text, clearly marked off, for example with tags |
| **Rules** | Length, language, what to leave out |
| **Format** | Table, JSON, three bullet points |
| **Example** | One good result says more than ten rules |
| **Way out** | "If the text doesn't say, answer: not stated" |

### The techniques
| Technique | What you do | When |
|---|---|---|
| **Zero-shot** | Only instruct | Clear tasks, modern models |
| **One-shot** | One example | To fix a format |
| **Few-shot** | 2 to 10 examples[^2005.14165] | Own categories, particular style. See [learning in context](topic:in-context-learning) |
| **Role** | "You are an editor for medical texts" | Tone and vocabulary. It didn't make answers to factual questions any better in a test with 162 roles[^2311.10054] |
| **System prompt** | Standing rules for the entire conversation | Every application |
| **[Chain of thought](topic:chain-of-thought)** | Let it work in steps | Calculating, logic |
| **Self-consistency** | Ask several times, take the most common answer | When a mistake is expensive |
| **[Tree of thoughts](topic:chain-of-thought)** | Follow several ways, drop the bad ones | Planning, puzzles |
| **Least to most** | First split into sub-questions, then solve one after another | Complex tasks |
| **Step back** | First ask for the general principle | Specialist questions |
| **Generated knowledge** | First list facts, then answer | General knowledge |
| **[ReAct](topic:agent-loop)** | Alternate thinking and tool use | Agents |
| **Reflect and improve** | Draft, criticise, revise | Texts, program code |
| **Prompt chaining** | One step per prompt, checks in between | Long jobs, see [workflows](topic:agentic-workflows) |
| **Meta-prompting** | Let the model write or improve the prompt | Starting out |
| **Templates and prefilling** | Give a form with blanks, or the beginning of the answer | Fixed structure. Newer Claude models [refuse a given beginning](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), so use [structured output](topic:structured-outputs) |
| **Ask me first** | "Ask up to three questions before you start" | Vague orders |

A survey lists several dozen more, most of them combinations of these[^2406.06608].

### Working like an engineer
```steps
Collect cases: 20 to 50 real inputs, including nasty ones.
Write simply: Start with a short, clear prompt.
Look: Read the wrong answers and name the cause.
Change one thing: Then test all the cases again.
Save: Keep the prompt with a version number, like program code.
```

Later a program can take over the searching. See [prompt optimisation](topic:prompt-optimization).

### For reasoning models
State the goal and the conditions, not every step. They plan for themselves, and detailed step-by-step orders can get in the way.

### Further reading
The [Prompt Engineering Guide](tool:prompt-engineering-guide) collects techniques with examples.
# maths
**What a prompt does.** The model has fixed weights $\theta$. A prompt $c$ only changes the condition:

$$
P_\theta(y\,|\,c,x)
$$

A better prompt moves probability towards the answers you want. It can't add any that the model would never give.

**Is version B really better?** On $n$ cases, A gets a share $\hat p$ right. The uncertainty is about

$$
\pm1.96\sqrt{\frac{\hat p(1-\hat p)}{n}}
$$

For $\hat p=0.8$ and $n=50$ that's $\pm11$ percentage points. Going from 80% to 84% on 50 cases says almost nothing. With $n=1{,}000$ the margin shrinks to $\pm2.5$.

**Better: compare case by case.** Count only the cases where exactly one of the two versions is right. If B wins 12 of these and A 3, then under pure chance the probability of a result at least this lopsided is

$$
2\sum_{k=12}^{15}\binom{15}{k}\,2^{-15}=3.5\%
$$

That is a useful hint, even though there were only 50 cases.
# wrong
> There are secret phrases that unlock better answers.

With current models, role-play openings, bribes and capital letters bring little compared with a clear goal, the right material and one good example.
