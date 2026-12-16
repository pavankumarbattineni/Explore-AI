# plain
You can build a house in three ways. You draw the plan yourself and pour the concrete. You buy a kit and put it together. Or you move into a furnished flat. The more that's already decided, the sooner you live there, and the harder it is to move a wall.

Agent frameworks are the same choice. Some give you just a few helpful parts. Others hand you a finished agent in which you only enter instructions.

There are dozens of them, and every week a new one is called the best. The good news: the differences matter less than the advertising suggests. At the heart of each there's the same small [loop](topic:agent-loop).

What really counts is whether you can look inside, whether a run survives a crash, and whether you can leave again if the project dies. Because some do.
# how
### Sorted by what they decide for you
| Style | You write… | Frameworks |
|---|---|---|
| **None** | The loop yourself, around 50 lines | Only a model's [interface](topic:using-an-llm-api) |
| **Draw the flow** | Steps and transitions as a graph | [LangGraph](tool:langgraph), [Microsoft Agent Framework](tool:microsoft-agent-framework) |
| **Small loop with handoffs** | Agents with tools | [OpenAI Agents SDK](tool:openai-agents-sdk), [Google ADK](tool:google-adk), [Strands](tool:strands), [Agno](tool:agno) |
| **Describe a team** | Roles and tasks | [CrewAI](tool:crewai), [AG2](tool:ag2), [CAMEL](tool:camel), [AgentScope](tool:agentscope) |
| **Typed** | Data types, checked by Python | [Pydantic AI](tool:pydantic-ai), [Atomic Agents](tool:atomic-agents) |
| **Agents write code** | Tasks | [smolagents](tool:smolagents) |
| **Documents first** | Sources and queries | [LlamaIndex](tool:llamaindex), [Haystack](tool:haystack) |
| **Finished [harness](topic:harness-engineering)** | Instructions and skills | [Deep Agents](tool:deep-agents), [Claude Agent SDK](tool:claude-agent-sdk) |

**Other languages.** TypeScript: [AI SDK](tool:vercel-ai-sdk), [Mastra](tool:mastra), [VoltAgent](tool:voltagent), [Genkit](tool:genkit), [eve](tool:eve). Java: [Spring AI](tool:spring-ai), [LangChain4j](tool:langchain4j). Go: [Eino](tool:eino). Rust: [Rig](tool:rig).

**Who runs it?** A framework is only code. It needs a place to run, your own or a [managed runtime](topic:agent-runtimes), and several makers now sell both together.

### Seven questions before deciding
1. Can I see *every* prompt that goes to the model?
2. Does the [state](topic:agent-runtimes) survive a crash?
3. Can I change the model without rewriting?
4. Are [approvals](topic:human-in-the-loop) and streaming built in?
5. Can I [trace](topic:llm-observability) every step?
6. Who maintains it, and who uses it in earnest?
7. How do I get out again?

### How to choose
```steps
Build without: Write the loop yourself once. An afternoon, and you understand everything that follows.
Name the need: What is really missing? State, approval, several agents?
Try two: The same small task in two frameworks.
Compare: Lines of code, readability of errors, traces.
Separate: Keep your tools and prompts in files of their own.
```

### The field keeps moving
AutoGen made conversations between agents popular in 2023[^2308.08155]. In 2026 Microsoft archived it and pointed to the Agent Framework, which also succeeds Semantic Kernel. OpenAI's experiment Swarm became the Agents SDK, and since OpenAI's drawn Agent Builder ended on 30 November 2026 it's one of the suggested replacements for that too.

So keep what's valuable independent of the framework. Two open formats help: put tools behind [MCP](topic:mcp) and write procedures as [skills](topic:agent-skills). Both work in many frameworks, so they can move with you, along with your prompts and tests.
# maths
**What an abstraction costs and brings.** Development time as a rough model with start-up effort $a$, effort per function $b$ and $n$ functions:

$$
T(n)=a+b\,n
$$

| | $a$ (days) | $b$ (days) | $n=3$ | $n=20$ |
|---|---|---|---|---|
| No framework | 1 | 1.5 | 5.5 | 31 |
| Framework | 4 | 0.8 | 6.4 | 20 |

They cross at $n=\frac{4-1}{1.5-0.8}=4.3$ functions. For a small tool the framework doesn't pay, for a product it does. The numbers are invented, but the pattern is general.

**The hidden item is leaving.** With probability $q$ per year that a project is discontinued, and a moving cost $M$, the expected cost over $y$ years is

$$
\big(1-(1-q)^y\big)\,M
$$

For $q=15\%$ and $y=3$ there's a 39% chance of having to move. If only 20% of your code touches the framework, $M$ is correspondingly small. That's the value of a thin layer in between.

**More steps, more tokens.** If a framework adds $s=800$ tokens of its own instructions to every call, then at 50 calls per task and 10,000 tasks that's 400 million tokens a month. Look at the real prompts.
# wrong
> The framework makes the agent good.

Clear tools, the right context and honest tests do that. A good agent can be built in any of them, and so can a bad one.
