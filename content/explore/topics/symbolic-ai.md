# plain
Imagine a doctor dictating every rule they use. "If there is a fever and a stiff neck, then consider meningitis." Write down enough rules like that and a machine can give advice.

This was the first serious plan for artificial intelligence. Knowledge is written as **symbols**, words and facts a person can read, and the machine reasons over them with logic. There is no learning and no guessing. You can ask why it decided something, and it shows you the rules it used.

It worked well in small, tidy areas. Then it met the real world, where there is always one more exception. Experts couldn't put everything they knew into rules, and the rules they gave began to contradict each other.

The idea did not disappear. Tax software, access control, databases and the checks around today's chatbots still run on it.
# how
A classic **expert system** has three parts: facts, *if-then* rules, and an **inference engine** that applies the rules to the facts.

```steps
Facts: The patient has a fever. The patient has a stiff neck.
Match: Find every rule whose conditions are all true now.
Fire: Apply one of them and add its conclusion to the facts.
Repeat: New facts make new rules apply, until nothing changes.
Explain: Show the chain of rules that led to the answer.
```

### The techniques
| Technique | What it does | Where it lives on |
|---|---|---|
| **Forward chaining** | From facts to conclusions | Business rules, alerts |
| **Backward chaining** | From a goal back to the facts it needs | Prolog, diagnosis |
| **Formal logic** | Proves that a statement must follow | Theorem provers, chip verification |
| **Semantic networks and frames** | Link concepts by relations such as "is a" | [Knowledge graphs](topic:knowledge-graphs), ontologies |
| **Constraint solving** | Finds values that satisfy every condition | Timetables, SAT solvers |
| **Certainty factors** | Attach a degree of belief to a rule | Replaced mostly by probability |
| **Pattern scripts** | Match a phrase, fill in a template | [ELIZA](model:eliza)[^10.1145/365153.365168], phone menus |

MYCIN, in the 1970s, advised on blood infections with several hundred rules. Commercial expert systems followed in the 1980s.

### Why the boom ended
- **The knowledge bottleneck.** Getting rules out of experts was slow, and much of what they knew they couldn't say.
- **Brittleness.** Outside its area a rule system doesn't become less sure. It is simply wrong.
- **Upkeep.** With thousands of rules, nobody could foresee what changing one would do.

Expectations ran far ahead of results and money was withdrawn twice, in the 1970s and the late 1980s. These periods are called the **AI winters**.

### Neuro-symbolic systems
Many strong systems now pair the two. A neural network proposes and a symbolic part checks: a language model writes a proof and a proof checker verifies it, or a model writes code and a compiler rejects what doesn't fit. Learning supplies the ideas, logic supplies the guarantee.

At the 2024 International Mathematical Olympiad, Google DeepMind's AlphaProof wrote its proofs in a formal language, in which a program checks every step. Together with a geometry system it [solved four of the six problems](https://doi.org/10.1038/s41586-025-09833-y), though it took days where pupils have hours. More in [AI for maths](topic:ai-for-maths).
# maths
**One rule of inference does most of the work.** *Modus ponens*: from $A$ and $A\Rightarrow B$, conclude $B$. An inference engine applies it until nothing new appears.

**Why logic was attractive.** If the facts and rules are true, everything derived from them is true. This property is called **soundness**. No learned model has it.

**Why logic was hard.** Checking whether a formula with $n$ yes-or-no variables can be satisfied may mean trying all

$$
2^n
$$

assignments. With $n=50$ that is about $1.1\times10^{15}$. Modern SAT solvers do far better on practical problems by learning from each dead end, but no method is known that is fast on every case.

**Certainty factors.** MYCIN combined two positive pieces of evidence with strengths $a$ and $b$ as

$$
a+b(1-a)
$$

For $a=0.6$ and $b=0.5$ this gives $0.8$. It behaves sensibly, yet it equals true probability only under strong independence assumptions. That is one reason [Bayesian networks](topic:probabilistic-models) took its place.
# wrong
> Symbolic AI failed.

It stopped being called AI. Compilers, databases, planners, spreadsheets and theorem provers all grew from the same ideas, and they run most of the world's software.
