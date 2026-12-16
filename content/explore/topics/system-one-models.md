# plain
Some questions need an essay. Others need only: "yes, 92% sure."

Is this message urgent? Which of these five departments should handle it? Is this payment suspicious? Today such questions are often put to a chatbot, which writes a sentence, and a program then has to find the answer in it. It's like asking a novelist to tick a box.

**System One models** tick the box. They read the question and the case and return one decision of the requested kind, together with how sure they are. They write nothing. They do it in one step, so they are quick and cheap.

The name comes from psychology: System 1 is fast, intuitive judgement, System 2 is slow, careful thought. The category appeared only in September 2026, and within weeks several large companies had a model of this kind. The first independent tests are out too. They confirm the speed and find that "92% sure" doesn't always mean 92%.
# how
You describe the decision in words and say which **type** of answer you want.

| Type | Example |
|---|---|
| Yes or no | Does this comment break the rules? |
| One of several | Which queue? |
| Several at once | Which tags apply? |
| A number | How many days will this take? |
| An order | Which of these results fits best? |

### Compared with the alternatives
| | Trained classifier | Language model | System One model |
|---|---|---|---|
| New task | Needs labelled data | A prompt | A prompt |
| Output | Label and score | Text to be parsed | Typed value and probability |
| Delay | Milliseconds | Up to seconds | Milliseconds, according to the makers |
| Probability | Often good | Often unreliable | The main promise, only partly kept |
| Explains itself | No | Yes, not always truthfully | No |

### Who makes them
[Jev](model:jev) from TypeSafe AI [came first](https://typesafe.ai/blog/introducing-system-one-models-and-jev), on 15 September 2026. As of December 2026 there are many more:

- **As a service:** OpenAI's [Decisions API](https://developers.openai.com/api/docs/guides/decisions) with yes/no, choice and score, also for pictures, open to everyone since 22 October.
- **With open weights:** [Nemotron 3.5 Decision](model:nemotron-3.5-decision-8b) from NVIDIA, [d1](model:d1-3b) from Liquid AI, and several smaller projects.
- **Research:** Jeva reads the question and each option separately, so the order of the options can't change the answer, and "none of these" is possible[^2610.18773]. Jeveration uses the same trick to make a whole picture in one step[^2611.24738].

### What independent tests found
- One study tested Jev and two open families on made-up tasks with known answers[^2610.11392]. Jev followed stated rules best. But rewording the same rule moved its accuracy by up to 24 points, and it was *less* sure than it should have been.
- Another compared them with trained classifiers[^2610.00346]. With labelled data, a small tuned classifier won nearly everywhere. Attaching the words "yes" and "no" to the opposite meanings changed half of Jev's answers.
- Both used early versions. Versions change quickly, so check for yourself.

### The same job without a new model
- **Read the probabilities** of "yes" and "no" in a language model instead of its text.
- **[Constrained output](topic:structured-outputs)** allows only the permitted answers.
- **Zero-shot classifiers** based on textual entailment: "this text implies that it is urgent".
- **[Embeddings](topic:embedding-models)** plus a small classifier on a few hundred examples.
- **[Rerankers](topic:reranking)** for ordering.

Compare any new product with these before paying for it.

### Where it fits
[Routing](topic:model-gateways) between models, [guardrails](topic:guardrails), sorting mail, scoring leads, and the small decisions inside an [agent](topic:agent-loop): continue, stop or ask?

### What to test
1. Is it right, on *your* cases?
2. Is it **calibrated**? Do 80% of the answers given with 80% really hold?
3. Does it stay the same if you reword the instruction?
4. Does it say "unsure" when a case doesn't fit at all?
# maths
**From scores to a decision.** For options $y_1,\dots,y_K$ with scores $s_k$:

$$
P(y_k|x)=\frac{e^{s_k/T}}{\sum_je^{s_j/T}}
$$

The temperature $T$ is fitted on checked examples until the stated probabilities match reality.

**What to do with the probability.** If a wrong automatic decision costs $c_w$ and asking a person costs $c_h$, decide automatically only when

$$
(1-p)\,c_w<c_h\quad\Longleftrightarrow\quad p>1-\frac{c_h}{c_w}
$$

With $c_w=50$ and $c_h=2$, the limit is $p>0.96$. Without honest probabilities this rule is worthless. That is why calibration matters more here than another point of accuracy.

**Honesty as a goal in training.** The Brier score

$$
(p-y)^2
$$

and the log loss are *proper* scoring rules. The expected penalty is smallest when the model reports its real belief. Check: if the truth is "yes" with probability $q$, the expected Brier score is $q(p-1)^2+(1-q)p^2$. Its derivative $2(p-q)$ is zero exactly at $p=q$.

**The speed.** A language model needs one pass for the question and one for each further token of the answer. The pass for the question already yields the first token. So an answer of 50 tokens takes 50 passes, and a decision takes 1.
# wrong
> It is only a classifier with a new name.

A classifier has to be trained for each task. The claim here is that one model handles new decisions from a description alone, with probabilities you can trust. The first independent tests say: partly. New decisions do work from a description. The probabilities still have to be checked, and where you have labelled examples, the old-fashioned classifier is often better.
