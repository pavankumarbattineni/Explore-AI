# plain
You can order a garden shed in one sentence: "Wood, three by two metres, with a window." If it turns out differently, never mind. For a house you want drawings before the digger comes.

Software made with AI is at the same point. In February 2025 the researcher Andrej Karpathy coined the phrase **vibe coding**: you say what you want, accept whatever comes, and no longer look at the code. For a weekend toy it's wonderful. People who've never programmed are building their own small tools.

For anything that others rely on it isn't enough. There another way has proved itself: first write down what should come into being, in plain words. Argue about this text, not about a thousand lines of code. And only then let the agent build, piece by piece, with a test for each.
# how
### From play to product
| Way | You look at… | Suitable for |
|---|---|---|
| **Vibe coding** | Only the result | Toys, demonstrations, one-off scripts |
| **With an assistant** | Every change | Everyday programming |
| **Spec-driven** | The specification and the tests | Larger functions, teams |
| **Test-driven with an agent** | The tests | Clear logic, repairs |

### The sequence
```steps
Goal: What's the problem, for whom, and what isn't part of it?
Specification: Behaviour in plain sentences, with examples and special cases.
Agree: People read this text and argue about it now, not later.
Plan: Technology, data, interfaces, sequence.
Tasks: Small steps, each with its own check.
Build: The agent implements one step after another.
Review: Read the change, run the tests, look at the product.
Record: What was learned goes back into the specification.
```

### A good specification
- **Short.** One or two pages. Nobody reads twenty.
- **Examples instead of adjectives.** Not "user-friendly" but "whoever enters a wrong date sees what was expected".
- **What *not* to do.** Agents like to add things.
- **Edge cases:** empty, very long, twice at the same time, no permission.
- **How you'll know it's finished.**

### What happens to the text afterwards?
There are [three answers](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html):

| Kind | The specification… |
|---|---|
| **First** | Guides one job and is then put aside |
| **Anchored** | Stays and is updated with every change |
| **As the source** | Is the only thing people edit. The code is made from it |

The first is easy. The second needs discipline, because a text that no longer matches the code misleads people and agents alike. The third is still an experiment.

### Tools
| For | Tools |
|---|---|
| **Specification first** | [Spec Kit](tool:spec-kit), [OpenSpec](tool:openspec), [Kiro](tool:kiro), [BMAD](tool:bmad-method) |
| **Agents that build** | [Claude Code](tool:claude-code), [Codex](tool:codex), [Grok Build](tool:cursor) (formerly Cursor), see [coding agents](topic:coding-agents) |
| **Whole app from a description** | [Lovable](tool:lovable), [Bolt](tool:bolt), [v0](tool:v0), [Replit](tool:replit) |

### Does AI make people faster?
The findings contradict each other, and that's instructive:

| Study | Result |
|---|---|
| Experiment with Copilot, a new small task[^2302.06590] | 56% less time |
| Experienced developers in their own large projects, early 2025[^2507.09089] | 19% *more* time, although they felt faster |
| A [repeat](https://metr.org/blog/2026-02-24-uplift-update/) by the same group with later tools | About 18% less time for developers who took part again, 4% less for new ones. Both figures are very uncertain |

What remains is this: new and small goes fast, large and familiar less so. And one's own feeling isn't a measuring instrument.

Evidence on whether the specification itself helps comes largely from the makers of such tools. In a study of 2026 with 21 interviews, people who work this way reported more dependable agents, but also more planning and reviewing. They used it mainly for new functions[^2608.25202].

### Before strangers use it
Login and permissions, keys not in the code, inputs checked, backups, updates of packages, and at least one person who understands how it works. Security researchers regularly find open databases in hastily generated apps.
# maths
**Why early pays.** Let correcting a mistake cost 1 in the specification, 5 in the code and 30 in operation. Of 10 misunderstandings, a review of the text finds $60\%$, the code review half of the rest:

$$
6\cdot1+2\cdot5+2\cdot30=76
$$

Without a specification the code review finds 5 of 10:

$$
5\cdot5+5\cdot30=175
$$

If writing the specification costs fewer than 99 units, it pays. The factors vary greatly from project to project, but the order doesn't.

**Small steps.** If an agent implements a step of size $s$ correctly with probability $e^{-s/10}$, then one big step of 20 succeeds with $13.5\%$. Ten steps of 2 each succeed with $81.9\%$. All without a check have the same $0.819^{10}=13.5\%$. The gain comes only from *checking* after each: on average you need $\frac{1}{0.819}=1.22$ attempts per step, 12.2 in total of size 2, in place of $7.4$ attempts of size 20:

$$
24.4\quad\text{against}\quad147.8
$$

units of work.

**Reading the study correctly.** "56% less time" means 44 minutes in place of 100. "19% more" means 119 in place of 100. The two aren't opposites on a scale. They're different tasks and different people.
# wrong
> Programmers are no longer needed.

Typing is becoming less important. Deciding what's right, recognising what's missing, and answering for the result remain. With more generated code there's more of that work, not less.
