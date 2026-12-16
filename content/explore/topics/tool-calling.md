# plain
A language model sits in a room without windows. It has read a great deal, but it doesn't know what the weather is like outside, can't look at your calendar and is bad at mental arithmetic.

**Tool calling** gives it a hatch in the wall. The model writes on a slip: "Weather, city: Hyderabad." It pushes the slip out. Your program takes it, looks up the weather and pushes the answer back in. Now the model can continue writing.

The decisive point: the model *asks*. It never does anything itself. Whether the slip is carried out is decided by your program, and that's where every safety check belongs.

This small hatch turns a chatbot into something that can book, calculate, search and write program code. Nearly everything called an "agent" today is built on it.
# how
```steps
Describe: You tell the model which tools exist: name, purpose, parameters.
Choose: The model answers with a call instead of text.
Check: Your program checks the arguments, the rights and perhaps asks a person.
Run: Your program carries it out.
Report: The result, or the error, goes back to the model.
Continue: It answers, or calls the next tool.
```

The idea has several sources: MRKL connected models with calculators and databases[^2205.00445], ReAct interleaved thinking and acting[^2210.03629], and Toolformer taught itself to use tools[^2302.04761].

### What can be a tool?
Searching, calculating, running code, databases, files, e-mail, calendars, other models, a person ("ask the user"), and even "I'm finished".

### The variants
| Variant | Purpose |
|---|---|
| **Automatic** | The model decides whether and what |
| **Forced** | This tool must be used now |
| **In parallel** | Several independent calls at once |
| **In sequence** | One result is needed for the next call |
| **With code** | The model writes a small program that combines many calls. Saves round trips |
| **Found on demand** | With hundreds of tools, first search for suitable ones |
| **Hosted** | The provider runs search or code itself, for example in the [Responses API](tool:openai-responses) |
| **By a standard** | [MCP](topic:mcp) makes a tool usable in many programs |

The last two savings have become standard. [OpenAI](https://developers.openai.com/api/docs/guides/tools-tool-search) and [Anthropic](https://www.anthropic.com/engineering/advanced-tool-use) both offer a search for tools and calling by program code. Searching doesn't only save tokens. In Anthropic's own test with a large collection, one model chose and used tools correctly in 74% of cases in place of 49%, and a stronger one in 88% in place of 80%.

### Good tools for models
- **A name and description** as for a new colleague: when to use it, when not, what comes back.
- **Few and distinct.** Ten clear ones beat fifty similar ones.
- **Tailored to the task:** "find free appointment" in place of five technical single steps.
- **Short results.** Only what matters, with a way to ask for more.
- **Helpful errors:** "Date must be in the future, today is 3 March", not "Error 400".
- **Repeatable without damage:** booking twice by mistake must not book twice.

### Safety
Treat arguments like input from a stranger. Read without asking, confirm before deleting, paying or sending. Give every tool only the rights it needs. Results from the web may contain hidden orders. See [agent security](topic:agent-security).

[Composio](tool:composio), [Arcade](tool:arcade) and [Nango](tool:nango) supply finished connections, including logging in on behalf of users.
# maths
**What tool descriptions cost.** They travel along with every request. 50 tools of 300 tokens each are 15,000 tokens. Over 20 turns that makes 300,000 tokens read, before a single word of content. With [prompt caching](topic:cache-engineering) at a tenth of the price it's still

$$
15{,}000\cdot\Big(1+\frac{19}{10}\Big)=43{,}500
$$

token equivalents. A search that loads only 5 fitting tools avoids most of it.

**Success over several calls.** If one call is right with probability $q$, then $m$ in a row are with $q^m$. If the model may correct itself after an error *message* and manages that with probability $c$:

$$
q'=q+(1-q)\,c
$$

With $q=0.95$, $c=0.8$ and $m=10$: without correction $0.95^{10}=60\%$, with it $0.99^{10}=90\%$. Clear error messages are often the cheapest improvement there is.

**Time saved in parallel.** Three calls of 2 s, 1 s and 3 s take $6$ s one after another and $\max(2,1,3)=3$ s together.

**The form is a question of probability too.** A call is text that follows a schema, so it can be [enforced](topic:structured-outputs). Which tool is chosen, however, can't be enforced, only tested.
# wrong
> The model runs the tool.

It only writes down a wish. Your program runs it, and your program is responsible for checking whether it may.
