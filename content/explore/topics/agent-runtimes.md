# plain
A computer game without save points: you've been playing for four hours, the power goes off, everything is gone. Nobody would buy that.

Many AI agents are built just like that. A long job runs for an hour, then the server restarts, and all the work, including the money spent on it, is lost. Worse still: on restarting, the agent sends the e-mail a second time.

**Durable execution** means save points for programs. After every step what has happened is noted. If something fails, it goes on from there and not from the beginning. And an agent waiting for your approval can wait three days without any computer being switched on for it.

You hardly notice it as long as everything works. But it's the difference between a demonstration and something you can rely on.
# how
### Two ways to save
| | **Checkpoint** | **Replay** |
|---|---|---|
| Idea | Save the entire state after each step | Record the *results* of each step, run the program again and skip what's done |
| Example | [LangGraph](tool:langgraph) | [Temporal](tool:temporal), [Restate](tool:restate), [DBOS](tool:dbos), [Inngest](tool:inngest) |
| Advantage | Easy to picture, can go back | Ordinary program code, very robust |
| Catch | State must be storable | The code must run the same every time |

### What a runtime takes care of
```steps
Accept: Put the job into a queue, with a unique number.
Run: Carry out a step and save its result.
Repeat: On failure try again, with growing pauses.
Wait: For a time, an event or a person, without using a computer.
Resume: After a crash or an update from the last saved point.
Report: Show at any time where each run stands.
```

### The most important rule: do nothing twice
A step can be *repeated* although it had already succeeded, for example if the connection broke before the confirmation. So every action with consequences needs a unique **key**: "Payment for run 812, step 5". The recipient recognises the key and doesn't carry it out a second time. This is called **idempotent**.

### When a later step fails
Some things can't simply be repeated. The flight is booked, then the hotel turns out to be full. For this every step with consequences gets a **counter-step**: cancel the flight. If the run can't go on, the runtime carries out the counter-steps in reverse order. The pattern is called a *saga*. What can't be undone, such as a sent e-mail, belongs at the very end or behind an [approval](topic:human-in-the-loop).

### The choices
| Kind | Examples | Good for |
|---|---|---|
| **General workflow engines** | [Temporal](tool:temporal), [Restate](tool:restate), [Conductor](tool:conductor), [Dapr](tool:dapr) | Companies, many languages |
| **Light, with your database** | [DBOS](tool:dbos), [Hatchet](tool:hatchet) | Postgres is already there |
| **For web applications** | [Inngest](tool:inngest), [Trigger.dev](tool:trigger-dev) | TypeScript, background jobs |
| **Data and timetables** | [Kestra](tool:kestra), [Airflow](tool:airflow) | Nightly processes |
| **Especially for agents** | [LangGraph](tool:langgraph), [Letta](tool:letta) | Conversations with memory |
| **Run by the cloud** | [Bedrock AgentCore](tool:bedrock-agentcore), [Foundry Agents](tool:foundry-agents), [Gemini Agent Platform](tool:gemini-agent-platform) | Little operation of your own |

### What to look out for
- With replay, **time, chance and model calls** have to run as recorded steps, or the second run takes another path.
- **Changing the program** while old runs are still on the way needs versions.
- Save **large data** outside and note only the address.
- **Not every error deserves a retry.** A timeout does, a wrong address doesn't. Runs that have failed for good go on a list that a person looks at.
- A **maximum** for attempts, time and cost. A run that fails for ever also runs up bills for ever.

### Do you need one?
For chat answers of a few seconds: no. As soon as a run takes minutes, waits for people or does something that mustn't happen twice: yes.
# maths
**Without save points.** 100 steps, each failing with $0.5\%$:

$$
0.995^{100}=60.6\%
$$

finish in one go. The rest begins again. The expected number of steps until success is

$$
\frac{1-p^n}{(1-p)\,p^n}=\frac{0.394}{0.005\cdot0.606}=130
$$

With $2\%$ per step, it's already $327$. **With** save points only the failed step is repeated: $\frac{100}{0.995}=100.5$ steps.

**Doing it twice.** Let a step succeed, but its confirmation get lost with $0.1\%$. With 20,000 payments a month, $20$ would be made twice on repetition. With a key the recipient stores, it's none:

$$
f(f(x,k),k)=f(x,k)
$$

**Growing pauses.** With a start of 1 s and doubling, 8 attempts cover

$$
\sum_{i=0}^{7}2^i=255\text{ seconds}
$$

That bridges a typical short outage. With fixed pauses of 1 s it would have been over after 8 seconds.

**Waiting costs nothing.** A run waiting for approval for 3 days would occupy a process for 259,200 seconds. Stored, it's a row in a database of a few kilobytes.
# wrong
> A queue with retries does the same.

It starts the *whole* job again and repeats actions already carried out. For short, harmless tasks that's fine. For an agent that has already sent three e-mails it isn't.
