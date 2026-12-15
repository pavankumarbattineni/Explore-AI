# plain
Imagine you dictate letters, and all of them begin with the same three pages. A sensible typist keeps these pages ready and only types the new part.

But then one day you change a single word on page one. Now everything that follows has to be typed again.

AI providers work like that typist. If a request starts exactly like an earlier one, they don't read the beginning again. That makes it faster and, depending on the provider, up to ten times cheaper for this part.

The catch is the word *exactly*. A date in the first line, a tool in a different order, and the saving is gone, often without anyone noticing. **Cache engineering** is the skill of arranging everything so that the beginning stays the same for as long as possible.
# how
```lab
context-budget
```

What's kept is not the text but the calculated inner state, the [KV cache](topic:kv-cache). Each state depends on everything *before* it. So a change invalidates everything *after* it.

### The order
```steps
Tools: Descriptions that never change, always in the same order.
System: Rules and role.
Reference: Documents, examples, project information.
History: Only ever add at the end.
New: The current question, and everything that changes, such as date and time.
```

### The techniques
| Technique | Idea |
|---|---|
| **Stable beginning** | No time, no random number and no user name at the start |
| **Append only** | Never change or delete earlier turns |
| **Fixed format** | Always write JSON keys in the same order |
| **Set markers** | With some providers you say up to where to store |
| **Keep warm** | Send a small request before the storage time runs out |
| **Compact rarely** | Summarise in one big step, not a little each turn |
| **Switch off, don't remove** | Keep the description of a tool and only forbid its use |
| **Sub-tasks apart** | Give [sub-agents](topic:multi-agent-systems) their own context |
| **Send to the same machine** | For your own servers: [cache-aware routing](topic:serving-systems) |
| **Agents that decide themselves** | Newer research: the agent chooses what stays in the cache[^2610.28577] |

### Kinds of cache
| | What is reused? | Risk |
|---|---|---|
| **Prefix cache** | Calculated beginning | None. The answer stays the same |
| **Response cache** | The finished answer to the same question | Out of date |
| **Semantic cache** | The answer to a *similar* question, as in [GPTCache](tool:gptcache) | "Similar" can be wrong |

### The conflict with context engineering
[Context engineering](topic:context-engineering) says: throw out what's no longer needed. Cache engineering says: don't change anything. The compromise: let it grow up to a limit and then clean up once and thoroughly.

### How do you notice mistakes?
Most providers report how many tokens came from the cache. Watch this share like an important business figure. If it falls suddenly, somebody has changed something at the beginning.
# maths
**With and without.** A fixed beginning of $P$ tokens, $n$ turns, a cached token costs the share $r$, and writing costs the factor $w$:

$$
\text{without}=nP,\qquad\text{with}=P\big(w+(n-1)\,r\big)
$$

For $P=20{,}000$, $n=30$, $r=0.1$ and $w=1$: 30 against $1+2.9=3.9$ units, 87% saved. With a surcharge $w=1.25$ it's 4.15.

**From when is it worth it?** $w+(n-1)r<n$ gives

$$
n>\frac{w-r}{1-r}=\frac{1.15}{0.9}=1.28
$$

From the second use on.

**A growing conversation.** If each turn adds $a$ tokens, without a cache turn $k$ reads everything up to then:

$$
\sum_{k=1}^{n}k\,a=a\,\frac{n(n+1)}2
$$

For $a=2{,}000$ and $n=50$ that's $2.55$ million tokens. With a cache at $r=0.1$ each turn pays in full only for the new part: $100{,}000+0.1\cdot2{,}450{,}000=345{,}000$ equivalents, about a seventh.

**When to compact?** Shortening from $L$ to $S$ tokens costs one new write of $S$, and from then on saves $r(L-S)$ per turn. It pays off after $\frac{wS}{r(L-S)}$ turns. For $L=100{,}000$, $S=10{,}000$, $w=1$: $\frac{10{,}000}{9{,}000}\approx1.1$, so almost at once. Not counted here: what the summary costs and what it forgets.
# wrong
> Caching changes the answers.

A prefix cache saves only the repeated calculation. What comes out is the same. This doesn't hold for a *semantic* cache, which deliberately returns old answers to new questions.
