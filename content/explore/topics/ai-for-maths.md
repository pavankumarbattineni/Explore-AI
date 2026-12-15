# plain
In mathematics "nearly right" is the same as "wrong". A single faulty step, and the entire proof collapses, however elegant the rest is.

For language models, which like to be *plausible*, that's the hardest test of all. And at the same time the most honest. Nobody can talk their way out of it.

A few years ago they failed at primary school problems. In 2024 a system reached the level of a silver medal at the International Mathematical Olympiad, in 2025 gold. Since then mathematicians have been using them as conversation partners: for an idea, a counter-example, a tedious intermediate step.

A second development makes it really interesting. There are languages in which proofs are written so precisely that a *computer* can check every step. If an AI writes its proof in such a language, you no longer have to trust it. The checker says yes or no.
# how
### Two worlds
| | **In words** | **Formal** |
|---|---|---|
| Looks like | A textbook | A program |
| Who checks? | People, or another model | A small checking program. No doubt remains |
| Advantage | Quick, understandable, any field | Certain |
| Disadvantage | Errors hide well | Laborious, not everything has been translated yet |
| Languages | English | **Lean**, Isabelle, Rocq |

### What a formal proof looks like
```lean
theorem add_swap (a b : Nat) : a + b = b + a := by
  exact Nat.add_comm a b
```

The checker confirms that the step really proves the statement. Lean's library *Mathlib* contains a large part of university mathematics.

### How models learn it
```steps
Read: Texts, textbooks and formal libraries.
Translate: Turn statements in words into formal ones (autoformalisation).
Search: Suggest steps and have each checked.
Learn: Successful proofs are the reward. Nobody has to mark them.
Grow: Generate easier variants of hard tasks and begin with those.
```

It's an ideal case for [reinforcement learning](topic:grpo), because the reward can't be cheated. DeepSeekMath, where GRPO was introduced, showed how far one gets with good data and checkable results[^2402.03300]. See [DeepSeekMath](model:deepseek-math).

### What's the state of things?
| Area | State |
|---|---|
| **School and university tasks** | Largely solved by strong [reasoning models](topic:reasoning-models) |
| **Olympiad** | Gold level since 2025 |
| **FrontierMath:** new problems by experts | From 2% at the start in 2024 much further, but not solved[^2411.04872] |
| **Open problems** | Individual contributions, mostly together with people |
| **New theories** | Remain human work |

### Techniques for everyday use
- For **calculating**, use a program or a [tool](topic:tool-calling), not the model's head.
- Ask several times and compare the *results*.
- Have it look for a **counter-example** first. That's often quicker than a proof.
- Ask: "Which step is the weakest?" And check that one.
- Test special cases: $0$, $1$, very large, negative.

### What it's good for in learning
Explaining in another way, generating exercises, finding the mistake in *your* working. Let it give hints and not the solution. The struggle in between is the learning.
# maths
**Why long proofs need a checker.** If each step is right with $99\%$, a proof of 100 steps is free of errors with

$$
0.99^{100}=37\%
$$

With a check after every step and up to 4 attempts, each step succeeds with $1-0.01^4=99.999999\%$, and the whole proof is practically certain.

**Searching for a proof** is a tree. With $b=32$ suggested steps and depth 10 there would be $32^{10}\approx10^{15}$ ways. A model that puts the right step among its first 4 suggestions reduces that to $4^{10}\approx10^6$. With a good evaluation of the positions, as in [chess](topic:game-playing-ai), a few thousand are enough.

**An honest example.** "$n^2+n+41$ is always prime." For $n=0,1,2,\dots$ you get 41, 43, 47, … and it holds for 40 values in a row. At $n=40$:

$$
40^2+40+41=40\cdot41+41=41^2=1681
$$

Not prime. Forty examples prove nothing, *one* counter-example settles it. This is why testing examples is good and no replacement for a proof.

**Comparing results** is the weakest form of a check. A model can reach the right number with two mistakes that cancel out. If an answer is a number from 0 to 999, pure guessing hits with $0.1\%$. With "yes or no" it's 50%, and one right answer says almost nothing.
# wrong
> Language models can't do arithmetic, so they can't do mathematics either.

Multiplying long numbers is a job for a calculator. Proving means having ideas and combining them. They're different abilities, and models have made enormous progress with the second.
