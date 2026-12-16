# plain
Program code is a language with a referee. A poem can be good or bad, and people will argue about it. A program runs or it doesn't.

For language models that's a stroke of luck. They've read millions of programs along with the explanations around them. They know how such texts usually go on. And unlike with poems, they can *check* whether what they've written is right, and practise on it a million times.

That's why AI has got as far in programming as hardly anywhere else. From completing a line it went to whole functions, and from there to repairing unfamiliar projects.

This page is about the *models*. How a whole worker is made from one, with tools and tests, is under [coding agents](topic:coding-agents).
# how
### The stages
| Year | Model | What was new |
|---|---|---|
| 2021 | [Codex](model:codex) | Functions from a description. Basis of the first Copilot[^2107.03374] |
| 2022 | [AlphaCode](model:alphacode) | Thousands of attempts, filtered by tests. Average in competitions[^2203.07814] |
| 2023 | [StarCoder](model:starcoder) | Open, with documented data and an opt-out for authors[^2305.06161] |
| 2023 | [Code Llama](model:code-llama) | Free weights, built on Llama 2 |
| 2024 | DeepSeek-Coder | Open, ahead of GPT-3.5 in its makers' tests[^2401.14196] |
| since 2024 | [Reasoning models](topic:reasoning-models) | Learned from tests as reward |

Today there's hardly any separate "code model". The large general models are also the best programmers.

### How they learn
```steps
Read: Public code, documentation, questions and answers, changes with their reason.
Gaps: Cut out a piece in the middle and guess it from before and after.
Instructions: Task and good solution, explanations, repairs.
Practise: Solve tasks, run the tests, strengthen what passes.
Projects: The same in whole repositories with tools.
```

### The techniques when using them
| Technique | Idea |
|---|---|
| **Fill in the middle** | Completes at the cursor with a view in both directions |
| **Context from the project** | Show matching files, types and examples |
| **Run and repair** | Read the error message, improve, repeat |
| **Several attempts with tests** | Generate ten, keep the one that passes |
| **Test first** | The test as an exact description |
| **[Forced grammar](topic:structured-outputs)** | Only valid syntax |
| **Translating** | From old to new languages |
| **Explaining** | Often the most valuable function in unfamiliar projects |

### How it's measured
**HumanEval** (2021): 164 small functions, practically solved today. **LiveCodeBench** collects competition tasks with their date, so that you can leave out everything older than the model. **SWE-bench** uses real bugs in real projects[^2310.06770].

Careful with the last one. Its best-known part, *Verified*, has leaked into the training data, and OpenAI [stopped reporting it](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) in February 2026. In the successor, *SWE-Bench Pro*, 480 of 731 tasks had to be repaired or removed[^2610.24206]. Newer tests such as DeepSWE use tasks written from scratch[^2607.07946]. More under [evaluation](topic:llm-evaluation).

### Dangers
| Danger | Protection |
|---|---|
| Invented functions and packages | Look in the documentation. Attackers register such names |
| Security holes | Scanner and review. Models learned from insecure examples too. In [Veracode's tests](https://www.veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62) of October 2026, 38% of the generated pieces of code had a flaw |
| Old versions | Provide current documentation, with [Context7](tool:context7) for example |
| Licences | Check long, literally identical passages |
| Works, but nobody understands it | Have it explained, simplify, cut |

### Writing a good task
Language and version. Inputs, outputs, one example. Edge cases. What must *not* be changed. And how it will be checked. [Tabnine](tool:tabnine) and others offer completion that stays in your own network.
# maths
**pass@k.** How probable is it that at least one of $k$ attempts is right? If out of $n$ generated ones $c$ are right:

$$
\text{pass@}k=1-\frac{\binom{n-c}{k}}{\binom nk}
$$

With $n=10$, $c=3$, $k=2$: $1-\frac{21}{45}=53.3\%$. The obvious estimate $1-(1-0.3)^2=51\%$ is slightly too low.

**Filling in the middle** needs no new network, only a different order. From beginning $A$, middle $M$ and end $E$ comes the training text

$$
\langle\text{pre}\rangle A\,\langle\text{suf}\rangle E\,\langle\text{mid}\rangle M
$$

The model still guesses only the next token, but has seen $E$ beforehand.

**AlphaCode's filter.** Suppose only 1 in 1,000 attempts is right. From 10,000 attempts 10 are right. The example tests from the task let through every right one and 1% of the wrong ones, so 100. Among the 110 remaining, guessing gives 9%. Now group by *behaviour*: run all of them on new inputs. Right ones agree with each other, wrong ones scatter. Submit one from each of the 10 largest groups.

**How good do tests have to be?** A test discovers a certain error with probability $d$. With $m$ independent ones, $(1-d)^m$ stay undetected. With $d=0.3$ and $m=10$ that's 2.8%. Ten tests that all check the same thing count as one.
# wrong
> It compiles, so it works.

That means only that the grammar is right. Tests show what it *does*. Whether that's what was *wanted* only a person can say.
