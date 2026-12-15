# plain
Some questions need an essay. Others need only: "yes, 92% sure."

Is this message urgent? Which of these five departments should handle it? Is this payment suspicious? Today such questions are often put to a chatbot, which writes a sentence, and a program then has to find the answer in it. It's like asking a novelist to tick a box.

**System One models** tick the box. They read the question and the case and return one decision of the requested kind, together with how sure they are. They write nothing. They do it in one step, so they are quick and cheap.

The name comes from psychology: System 1 is fast, intuitive judgement, System 2 is slow, careful thought. The category appeared only in October 2026. Most of what is known about it comes from its makers, so treat the claims with interest and with care.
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
| Probability | Often good | Often unreliable | The main promise |
| Explains itself | No | Yes, not always truthfully | No |

**Jev** was the first widely noticed one[^2610.18773], and a follow-up extends the idea towards generating[^2611.24738]. See [Jev](model:jev).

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

**The speed.** A language model needs one pass for the question and one for each token of the answer. A decision needs only the first. For an answer of 50 tokens, that is 1 pass against 50.
# wrong
> It is only a classifier with a new name.

A classifier has to be trained for each task. The claim here is that one model handles new decisions from a description alone, with probabilities you can trust. Whether that claim holds is for independent tests to show. So far there are few.
