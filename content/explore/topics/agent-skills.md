# plain
A new employee doesn't learn every manual by heart. They know that there's a folder "Travel expenses" on the shelf, and open it when they have to claim some.

AI agents used to have to carry everything in their head. Every rule, every procedure was in the long instruction at the beginning. The longer it got, the less reliably it was followed.

**Agent Skills** are the shelf. A skill is simply a folder with a text file: what's it called, when do you need it, how is it done? The agent sees only the spines. It takes out a folder when the job fits.

The charming thing is that anyone can write one. No programming, just good instructions. And what one person has written helps everyone in the team, in many different programs.
# how
### What a skill looks like
| Part | Content | Loaded |
|---|---|---|
| **Name and description** | What it is and *when* to use it | Always |
| **`SKILL.md`** | The instructions | When it fits |
| **References** | Tables, examples, rules | When needed |
| **Scripts** | Finished little programs | Run, not read |
| **Templates** | Documents, images | When needed |

This stepwise loading is called **progressive disclosure**.

### How one is used
```steps
Look: At the start the agent sees only the list of names and descriptions.
Recognise: The task fits one of them.
Open: It reads the instructions.
Follow: It works through them, runs scripts, opens references.
Put away: For the next task the folder is closed again.
```

### Writing a good one
- **The description decides** whether it's ever used. Name the occasions: "Use this when someone wants to change an invoice".
- **Short and focused.** One skill, one task.
- **Write what the agent *doesn't* know:** your conventions, pitfalls, order. Not general knowledge.
- **Explain why.** A reason carries over to new cases, a bare order doesn't.
- **Put calculations in scripts.** They produce the same thing every time.
- **Test:** the same task with and without it, several times.

### Does it help?
A benchmark from 2026 compared agents with and without skills. Carefully written ones raised the average success rate from 34% to 51%. Short, focused skills did better than exhaustive ones. In a side test, agents first wrote their own skills and then worked with them. They did 8 to 12 points *worse* than with none[^2602.12670].

It's different when a machine may practise. *SkillOpt* changes a skill in small steps and keeps a change only if the result on separate test tasks rises. In its authors' tests such skills matched or beat those written by people[^2605.23904]. So what counts isn't who writes the skill but whether somebody *tests* it.

### Compared with the neighbours
| | For |
|---|---|
| **[Prompt](topic:prompt-engineering)** | This one task |
| **`AGENTS.md`** | What *always* applies in the project |
| **Skill** | What's needed *sometimes* |
| **[MCP](topic:mcp)** | Access to a system |
| **[Sub-agent](topic:multi-agent-systems)** | A side job with its own window |

A skill explains *how*, a tool gives the *ability to*. Often they belong together.

### Caution
Skills can contain programs and hidden orders. Read foreign ones like foreign software, and check them with a tool such as [SkillSpector](tool:skillspector). Anthropic's [collection](tool:anthropic-skills) is a good model. The [specification](tool:agent-skills-spec) is open and now belongs to the Agentic AI Foundation. It allows up to 1,024 characters for the description.
# maths
**What loading step by step saves.** 60 skills with 80 tokens of description and 2,500 tokens of instructions each:

$$
\text{all at once: }60\cdot2{,}580=154{,}800,\qquad\text{step by step: }60\cdot80+2{,}500=7{,}300
$$

That's 21 times less for a task that needs one skill.

**When is a skill used at the right moment?** Two kinds of mistake matter: *not used although needed* (recall) and *used although not needed* (precision). Try 20 suitable and 20 unsuitable requests. If it triggers on 16 of the suitable and 4 of the unsuitable:

$$
\text{recall}=\frac{16}{20}=80\%,\qquad\text{precision}=\frac{16}{16+4}=80\%
$$

Too vague a description lowers the first, too broad a one the second.

**Does it really help?** From 34% to 51% means 17 points. With $n$ tasks per group the uncertainty of the difference is

$$
\sqrt{\frac{0.34\cdot0.66+0.51\cdot0.49}{n}}
$$

For $n=20$ that's 15 points, so in a small test of your own you could hardly tell the effect from chance. For $n=100$ it's 7 points, and the difference becomes clear.
# wrong
> Just let the model write its own skills.

Without a test that does harm: in the benchmark mentioned, agents did worse with their own skills than with none. A model mostly writes down what it knew already. Valuable is what only *you* know, or what has proved itself in a test.
