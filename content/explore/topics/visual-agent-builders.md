# plain
Boxes and arrows on a screen. When an e-mail arrives, read it. Is it an invoice? Then enter it into the table. If not, forward it to Anna. You can draw that, and then it runs.

**Visual builders** make automation possible for people who don't program. But their greatest strength is something else: *everybody* in the room can see what happens. The accountant points to a box and says: "That's wrong, with credit notes it works differently." They would never have found that in program code.

With AI these tools got a new kind of box: one that understands texts. That makes things possible for which you'd previously have needed a person.

The limits come with size. Ten boxes are clear. With two hundred you're looking for the mistake in a plate of spaghetti.
# how
### The families
| Family | Character | Examples |
|---|---|---|
| **Automation first** | Hundreds of apps, AI as one step | [n8n](tool:n8n), [Zapier](tool:zapier), [Make](tool:make), [Activepieces](tool:activepieces), [Windmill](tool:windmill) |
| **AI first** | Prompts, knowledge bases, agents | [Dify](tool:dify), [Langflow](tool:langflow), [Coze Studio](tool:coze-studio), [FastGPT](tool:fastgpt), [MaxKB](tool:maxkb), [Sim](tool:sim) |
| **Conversations** | Chatbots and phone | [Botpress](tool:botpress), [Voiceflow](tool:voiceflow), [Rasa](tool:rasa), [Dialogflow](tool:dialogflow) |
| **Company platforms** | Inside existing software | [Copilot Studio](tool:copilot-studio), [Agentforce](tool:salesforce-agentforce) |
| **Described, not drawn** | Say it in words, the system builds it | [Lindy](tool:lindy), [Gumloop](tool:gumloop), [LangSmith Fleet](tool:langsmith-fleet) |
| **Devices** | Sensors and home | [Node-RED](tool:node-red) |

### The building blocks
```steps
Trigger: A message, a time, a form, a change in a table.
Fetch: Get data from other programs.
Understand: A language model reads, sorts or extracts.
Decide: A condition, or a small agent.
Approve: A person looks at important cases.
Act: Write, send, file.
Catch errors: What happens if a step fails?
```

**Keep it readable.** Put parts that belong together into a small process of their own and call it from the big one. Ten boxes per picture is a good limit.

### Good for
Prototypes in an afternoon. Internal helpers. Steady processes with clear steps. Connecting programs that otherwise don't talk to each other.

### Less good for
Complicated logic with many exceptions. Large amounts of data. Products for customers. Anything that has to be tested automatically.

### Before you commit
| Question | Why |
|---|---|
| Can I export everything? | Platforms close. Flowise was archived in August 2026, and OpenAI's Agent Builder ended on 30 November 2026 |
| Can I run it myself? | Data protection, independence |
| What does the licence say? | "Fair-code", as with n8n, isn't open source. Dify adds conditions of its own to a free licence |
| How is it billed? | Per step, per run or per month. A loop can get expensive |
| Where are the access keys? | They open all the connected programs |
| Who installs updates? | If you run it yourself, you do. In n8n a [critical hole](https://github.com/n8n-io/n8n/security/advisories/GHSA-v4pr-fm98-w9pg) let strangers read files through certain forms until version 1.121 |
| Is there version history? | "Yesterday it still worked" |

### Growing out of it
When a process becomes important, rebuild the core as code and leave the edges in the builder: the trigger and the notifications. Many builders can call your own program as one step. It works the other way round too: [n8n](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.mcptrigger/), for instance, can offer a drawn process as a tool to any agent, over [MCP](topic:mcp).
# maths
**Number of paths to test.** With $k$ independent yes/no branches there are $2^k$ ways through. With 5 that's 32, with 10 1,024. No one tests that by clicking. Build small partial sequences with few branches, and test each on its own.

**Comparing the bill.** A process with 12 steps runs 3,000 times a month:

| Billing | Calculation | Result |
|---|---|---|
| Per step, 0.01 | $36{,}000\cdot0.01$ | 360 |
| Per run, 0.03 | $3{,}000\cdot0.03$ | 90 |
| Own server | fixed | 20 to 40 plus maintenance |

With few runs the order is reversed. Work it out before you build.

**When does automating pay?** It saves $m$ minutes per run, runs $r$ times a month, costs $B$ hours to build and $w$ hours a month to look after:

$$
\text{recovered after }\frac{B}{r\,m/60-w}\text{ months}
$$

With $m=4$, $r=300$, $B=24$ and $w=2$: $\frac{24}{20-2}=1.3$ months. With $r=40$ only $0.67$ hours are saved and 2 hours of care are needed: it never pays.
# wrong
> Without code there's no engineering.

Permissions, failures, tests and data protection remain. A process clicked together can delete the wrong data just as thoroughly as a programmed one.
