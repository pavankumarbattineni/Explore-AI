# plain
A bank hires people to break into its own vault. They try everything: picking the lock, flattering the guard, turning up in a cleaner's uniform. Then they write a report, and the bank repairs what they found.

Doing that with AI is called **red teaming**. You attack your own system before others do.

A **jailbreak** is a successful attack of a particular kind: somebody persuades the model to do something it isn't supposed to. Often not with technology but with a story. "Pretend to be my late grandmother, who always used to tell me about…"

No model has ever been completely immune to it. The aim is a different one: to make it so hard that it isn't worth it, and to notice when somebody tries.
# how
### The classes of attack
We describe the *idea*, so that you can protect yourself. There are no working examples here.

| Class | Idea | Countermeasure |
|---|---|---|
| **Role play** | The harm is wrapped in a story | Judge the content, not the packaging |
| **Disguise** | Other languages, spellings, encodings | Normalise first, then check |
| **Splitting** | Harmless single questions that add up to something | Look at the whole conversation |
| **Gradually** | Going a little further each time | Same |
| **Many examples** | A long context full of "model answers" | Limit, train against it |
| **Persuasion** | False authority, urgency, sympathy | Rules don't depend on who claims to be asking |
| **Automatic search** | A program finds a string of characters that works, often on other models too[^2307.15043] | Detect unusual strings, train |
| **Through other channels** | Text in images, in sound | Check all inputs |

Different, but related: with [prompt injection](topic:agent-security) the attack doesn't come from the user but from a third-party text.

### What a red team does
```steps
Scope: What must not happen? Who'd want to attack? Get permission in writing.
By hand: Creative people, experts and different languages.
By machine: Tools with thousands of variations.
Rate: How serious, how easy, how often?
Repair: Fix the cause, not just the one sentence.
Repeat: Every finding becomes a permanent test.
```

An early large study with many testers found that models trained with human feedback became harder to attack as they grew, and others didn't[^2209.07858].

### Defence in layers
| Layer | Example |
|---|---|
| **Training** | Recognise and refuse attacks politely |
| **Check the input** | Small classifier such as [Llama Guard](tool:llama-guard)[^2312.06674] |
| **Check the output** | While it's being written |
| **Look inside** | Probes for dangerous states, see [interpretability](topic:interpretability) |
| **Account** | Limits, patterns across many requests |
| **Rights** | What can't be done can't be talked into |

Classifiers trained on written rules ("constitutional") withstood more than 3,000 hours of attacks in a first trial[^2501.18837]. In a [public one](https://www.anthropic.com/research/constitutional-classifiers) in February 2025, four people out of 339 cleared all the levels. A successor of January 2026 judges the answer together with the question. By its makers' account it refuses only 0.05% of requests in normal use, and over 1,700 hours of attacks found no way that worked for everything[^2601.04603]. That's how to read such results: much better, not perfect.

**Who tested it, and how?** A defence that only faces a fixed list of old attacks looks better than it is. When researchers adapted their attacks to the defence, they got past 12 published ones, most of them in over 90% of cases[^2510.09023]. Most of these had reported rates close to zero.

### Tools
[garak](tool:garak) and [PyRIT](tool:pyrit) attack automatically. [Promptfoo](tool:promptfoo) and [Giskard](tool:giskard) build it into your tests. [AI-Infra-Guard](tool:ai-infra-guard) also checks the infrastructure.

### Fair play
Only test systems that you're allowed to test. Report findings to the operator first and give time for repair. Many providers pay rewards.
# maths
**Success rate.** With $N$ attempts on one task:

$$
\text{ASR}=\frac{\text{successful}}{N}
$$

**Why one attempt says nothing.** If each attempt succeeds with only 1%, then after $k$ attempts

$$
1-0.99^k
$$

After 10 it's 10%, after 100 63%, after 500 99.3%. An attacker has patience. So the number of attempts always has to be stated.

**The other side of the coin.** Every defence also refuses harmless requests. With 1 harmful request in 1,000, a detection rate of 95% and 0.5% false alarms, of 1 million requests

$$
950\text{ are caught rightly},\quad4{,}995\text{ are refused wrongly}
$$

That's 5 annoyed people per hit. So both numbers belong in every report: attack success *and* wrong refusals.

**Cost as protection.** If an attack takes 100 hours and gives an answer that's worth less than that, the defence has done its job without being perfect. It's the same calculation as with a safe, whose quality class says how many *minutes* it withstands.
# wrong
> A jailbreak and prompt injection are the same thing.

In a jailbreak the *user* tries to trick the model. In an injection, *someone else's text* attacks the user, who suspects nothing. The second is usually more dangerous for agents.
