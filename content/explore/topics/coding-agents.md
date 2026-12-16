# plain
Of all AI agents, those that write software work best. The reason is surprisingly dull: you can *try out* a program. It runs or it doesn't. The tests turn green or red.

With an essay, whether it's good is a matter of opinion. With code the computer replies at once and mercilessly. That's exactly what an agent needs: it makes an attempt, sees the mistake, repairs it, tries again. Until it works.

Such an agent behaves like a new colleague. It looks round the project, searches for the right place, changes a few lines, runs the tests and presents the result for review. Fast, tireless, well read.

But it's a colleague who doesn't know your business and who, under pressure, sometimes tricks the test in place of solving the problem. You're still the one who signs.
# how
```steps
Look round: Read the project's rules, search the code, understand the structure.
Reproduce: Make the bug visible, ideally as a failing test.
Plan: Which files, which approach? Ask about open points.
Change: Make the smallest change that solves it.
Test: Run tests, types and linters, look at the surface.
Repair: Read the errors and go again.
Present: A change with an explanation, for review.
```

### The forms
| Form | Examples | Good for |
|---|---|---|
| **Completing** | [GitHub Copilot](tool:github-copilot), [Tabnine](tool:tabnine) | While typing |
| **In the editor** | [Grok Build](tool:cursor) (called Cursor until November 2026), [Cline](tool:cline), [Windsurf](tool:windsurf), [Continue](tool:continue) | Working together |
| **In the terminal** | [Claude Code](tool:claude-code), [Codex](tool:codex), [OpenCode](tool:opencode), [Gemini CLI](tool:gemini-cli), [Aider](tool:aider) | Larger jobs, automation |
| **In the cloud** | [Devin](tool:devin), [OpenHands](tool:openhands), and others | Several at once, returns a change |
| **App from a description** | [Lovable](tool:lovable), [Bolt](tool:bolt), [v0](tool:v0), [Replit](tool:replit) | Prototypes |
| **Reviewing** | [CodeRabbit](tool:coderabbit), [Greptile](tool:greptile) | A second pair of eyes |

### What makes them good
- **Quick tests.** The most important investment of all.
- **A file with the rules:** `AGENTS.md` with commands, conventions and no-go areas. Short.
- **Small, clear jobs** with a sign of success.
- **A protected area:** a separate [branch and sandbox](topic:agent-sandboxes).
- **Searching like a programmer:** text search and reading often beat vector search.
- **Fresh eyes:** a second agent without the history reviews the result.

Surfaces designed for agents, with suitable search and edit commands, improved results markedly[^2405.15793]. [OpenHands](tool:openhands) is a widely used open platform[^2407.16741]. For bigger undertakings, write the specification first: [spec-driven development](topic:spec-driven-development).

### What benchmarks show and what they don't
SWE-bench uses real bug reports from Python projects[^2310.06770]. In 2023 the best systems solved about 2%, today strong ones solve most of them. But these are narrow repairs with existing tests, partly known from training. They say little about design, maintainability or unclear orders.

### Dangers
Tests passed for the wrong reason. Unnecessary code. Security holes. Invented packages whose name an attacker has registered. Secrets in the log. And *you* understanding your own project a little less every week.
# maths
**What do passed tests prove?** A change is right with probability $0.6$. The tests let through every right one and also $15\%$ of the wrong ones. After "green":

$$
P(\text{right}\,|\,\text{green})=\frac{0.6}{0.6+0.4\cdot0.15}=91\%
$$

One in eleven green changes is still wrong. With better tests, which let only $3\%$ through, it's $98\%$.

**When does an agent save time?** By hand: $T$. With an agent: describing $b$, reviewing $r$, and on failure (probability $1-p$) do it yourself after all:

$$
b+r+(1-p)\,T<T\quad\Longleftrightarrow\quad p>\frac{b+r}T
$$

For $T=60$ minutes and $b+r=20$, it pays off from $p=33\%$. For $T=10$ and $b+r=8$ only from $80\%$. So it's the *large, easily checked* jobs that bring most.

**Several attempts.** With tests as judge, $n$ independent attempts with $p=0.4$ succeed with $1-0.6^n$: 78% for $n=3$. Without tests you'd have to read three solutions.

**Mass brings risks.** If each change introduces a security hole with $1\%$, then among 200 changes there's at least one with $87\%$. More speed needs more checking, not less.
# wrong
> The AI wrote it, so I don't have to read it.

Whoever merges it answers for it. If you can't explain a change, you shouldn't accept it, whoever wrote it.
