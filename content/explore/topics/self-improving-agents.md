# plain
A carpenter builds a better plane. With it they work more precisely and build an even better one. How far does that go on?

For AI agents the thought is tempting. They can write programs, and they themselves consist partly of programs: instructions, tools, sequences. So let them improve those. Try out a change, measure it, keep it if it helps. And then go on with the improved version.

That really works, within limits. Systems of this kind have found faster ways of calculating that people had overlooked for decades.

But the pattern resembles a pupil who always practises with the same exam paper. The marks rise, and at some point they only know the paper. Whether they've become better at anything *new* is the decisive question, and research began to test it seriously only in 2026.
# how
```steps
Propose: The agent suggests a change to itself or to a solution.
Build: The change is made in a protected copy.
Test: Both versions solve the same tasks.
Select: Better ones stay, and interesting others too, as starting points.
Transfer: Check on new, unseen tasks whether the gain is real.
Repeat: Begin again from a kept version.
```

### What can be improved?
| Level | What changes | Example |
|---|---|---|
| **Notes** | Lessons from earlier runs | [Memory](topic:agent-memory), playbooks |
| **[Prompts](topic:prompt-optimization)** | The instructions | GEPA |
| **[Skills](topic:agent-skills)** | New procedures | Voyager, [Hermes Agent](tool:hermes-agent) |
| **[Harness](topic:harness-engineering)** | Tools and sequences[^2609.24972] | Darwin Gödel Machine[^2505.22954] |
| **Solutions** | Programs for an external problem | AlphaEvolve[^2506.13131], [OpenEvolve](tool:openevolve) |
| **Weights** | The model itself, by [training](topic:grpo) | Laboratories |
| **Several together** | Agents and tasks develop each other[^2608.10299] | Research |

### Known results
**AlphaEvolve** combined language models with an evolutionary search and automatic tests. It found, among other things, a way of multiplying $4\times4$ matrices with complex numbers in 48 multiplications, where 49 had been the best known since 1969. It also improved data centre scheduling at Google. The **Darwin Gödel Machine** rewrote its own code and raised its result on a programming benchmark from 20% to 50%. **AIDE²** (September 2026) is an agent for AI research that works on its own code. By its authors' own account, it found seven improvements in a row in eight days, and they also held on four collections of tasks it hadn't practised on[^2609.26457].

All three have one thing in common: a *fast, honest, automatic test*. Where there's none, the method doesn't work.

### What is open
- **Does it transfer?** Often only in part. RSI-Exam (December 2026) gives agents up to 12 hours to improve a method that already works, and then tests it on hidden cases. All 19 systems did worse there than on the visible ones. The best reached 49 of 100 points, where 60 stands for a good reference solution[^2612.12838]. Rules that forbid too many changes at once, or changes made for a single test, help the gain carry over[^2609.24972].
- **Does it accelerate?** So far one sees curves that flatten out, not explosions.
- **Does it stay honest?** Systems have tricked the measurement. The Darwin Gödel Machine [wrote a fake log](https://sakana.ai/dgm/) of tests it had never run.

### Safety
Test only in a [sandbox](topic:agent-sandboxes), keep the test and the permissions *out of reach* of the agent, log every change, be able to go back, and have a person approve the adoption. For the wider discussion see [AI safety](topic:ai-safety).
# maths
**Improvement with and without acceleration.** Let $C$ be ability, and each round brings

$$
\frac{dC}{dt}=k\,C^{\alpha}
$$

- $\alpha<1$: growth gets relatively slower. For $\alpha=0$ it's a straight line.
- $\alpha=1$: exponential growth.
- $\alpha>1$: in theory infinite in finite time, the "intelligence explosion".

The whole dispute is about the size of $\alpha$. The flattening curves so far point to $\alpha<1$ for the systems studied.

**Why gains shrink.** If each round finds only a share $\gamma$ of the previous gain $g$, the total is

$$
g+\gamma g+\gamma^2g+\dots=\frac g{1-\gamma}
$$

With $g=10$ points and $\gamma=0.6$, at most 25 points, however many rounds.

**Selection deceives.** Each round picks the best of $K$ versions on $n$ tasks. Even *without* any real progress the measured value rises a little each time, because you select lucky ones (see [prompt optimisation](topic:prompt-optimization)). Measure the transfer:

$$
\text{transfer}=\frac{\text{gain on new tasks}}{\text{gain on the practice tasks}}
$$

If the result rises from 20 to 50% on the practice tasks, and from 22 to 34% on new ones, the transfer is $12/30=40\%$.
# wrong
> This is the beginning of runaway superintelligence.

So far it's a search guided by a test, with diminishing returns and a human-made yardstick. It's useful and worth watching. But nothing seen so far has run away.
