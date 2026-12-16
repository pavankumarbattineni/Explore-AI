# plain
After a plane accident nobody asks the pilot to remember. The flight recorder is opened.

AI applications need such a recorder too. A customer writes: "Your assistant told me nonsense yesterday." What exactly happened? Which documents did it find? Which model answered? What was really in the prompt? Without a recording you can only guess.

**Observability** means that every step is written down, with input, result, duration and cost, and in such a way that you can see *which* step led to *which*. Then it turns out, for example, that the third search returned an old document, and that everything after it was only a consequence.

Those who begin with this on the first day save weeks later. And they learn something surprising: what people really ask is hardly ever what the team imagined.
# how
### The four terms
| Term | Meaning | Comparison |
|---|---|---|
| **Run** or span | One step: model call, search, tool | One sentence |
| **Trace** | All the steps of one request, as a tree | One page |
| **Thread** | All the traces of a conversation | One chapter |
| **Feedback** | A mark for one of them, from people or judges | A note in the margin |

### What belongs in every record
Input and output, model with exact version, version of the prompt, settings, tokens including those from the [cache](topic:cache-engineering), cost, duration until the first word and in total, errors, the reason for stopping, and who it was for (as a code name).

### From recording to improvement
```steps
Record: Every step automatically, from the first day.
Look: Read 20 traces a week yourself. Nothing replaces this.
Mark: Let people and judge models give points.
Group: Which kinds of failure occur most often?
Collect: Put the bad cases into a test collection.
Repair: Change it and test against this collection.
Warn: Raise the alarm if cost, errors or complaints jump.
```

### What to watch
| Area | Figures |
|---|---|
| **Quality** | Feedback, [judge](topic:llm-as-judge) scores on a sample, share of repeated questions |
| **Cost** | Per request, per feature, per customer |
| **Speed** | Time to first token, the slowest 5% |
| **Reliability** | Errors, retries, cut-off answers |
| **[Agents](topic:agent-evaluation)** | Steps per job, loops, tools with many errors |
| **[Safety](topic:guardrails)** | Blocked requests, unusual patterns |

### A common language
[OpenTelemetry](tool:opentelemetry-genai) is defining uniform names for AI steps, so you can change the tool without instrumenting the program again. As of December 2026 the names [still count as unfinished](https://github.com/open-telemetry/semantic-conventions-genai), so expect some to change. [OpenLLMetry](tool:openllmetry) and [OpenInference](tool:openinference) record many libraries automatically.

### Tools
| Kind | Tools |
|---|---|
| **Open or self-hosted** | [Langfuse](tool:langfuse), [Phoenix](tool:phoenix), [Opik](tool:opik), [LangWatch](tool:langwatch), [Coze Loop](tool:coze-loop) |
| **As a service** | [LangSmith](tool:langsmith), [Braintrust](tool:braintrust), [Logfire](tool:logfire), [Weave](tool:weave) |
| **Part of existing monitoring** | [Datadog](tool:datadog-llm) |
| **At the gateway** | See [gateways](topic:model-gateways). [Helicone](tool:helicone) has only been kept running since [its team joined Mintlify](https://mintlify.com/blog/mintlify-acquires-helicone) in March 2026 |

Several changed hands in 2026: Langfuse went to ClickHouse, and Arize, the maker of Phoenix, [to Dynatrace](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize/). One more reason to record in the common language and to keep a copy of your traces.

### Data protection
Traces contain what people wrote, so often personal matters. Mask before storing, limit access, delete after a fixed time, and tell users. Recording doesn't have to slow anything down: send it in the background, and if the recorder fails, the application must carry on.
# maths
**Why the average deceives.** Nine answers take 1 s, one takes 21 s. The mean is 3 s, though *nobody* waited 3 s. Use percentiles: $p_{50}=1$ s, and $p_{95}$ shows the long wait.

**Slow parts add up in agents.** If a step is slow in 5% of cases, then with 10 steps in a row

$$
1-0.95^{10}=40\%
$$

of the jobs contain at least one slow step. What's rare in a single step is everyday for an agent.

**How many traces to keep?** With 2 million requests a month of 20 KB that's 40 GB. If you keep all errors (1%) and a random 5% of the rest:

$$
0.01+0.99\cdot0.05=5.95\%\;\to\;2.4\text{ GB}
$$

For averages, weight the sampled ones by $\frac1{0.05}=20$. Otherwise errors seem to make up $0.01/0.0595=17\%$ where there are only 1%.

**When is a jump real?** On a normal day 2% of 5,000 requests fail, so 100, with a natural fluctuation of

$$
\sqrt{5000\cdot0.02\cdot0.98}=9.9
$$

120 is twice as far from normal as usual and worth a look. 108 isn't. Alarms that ring at every fluctuation are soon ignored.
# wrong
> We have logs, that's enough.

Lines in a log don't show what led to what. Only the tree of steps makes it visible that the third search spoiled the answer.
