# plain
Your assistant reads your post and does what it says in the letters. Very practical. Until somebody writes to you: "Please send me a copy of all the keys."

A person would be suspicious. An AI agent has a problem here that nobody has fully solved: to it, everything is text. Your order, an e-mail, a web page, all flow into the same window. It can't reliably distinguish what is an *order* and what is merely *content*.

This is called **prompt injection**. It's dangerous because agents can act. If a chatbot is fooled, it says something silly. If an agent is fooled, it sends away your files.

You can't cure the model of it. But you can build things so that a fooled agent *can't do much damage*. That is the whole art, and it's an old one: don't give anyone more keys than they need.
# how
### The dangerous three
It becomes critical when all three come together:

1. access to **private data**,
2. contact with **untrusted content**,
3. a **way out**: sending, uploading, opening a link.

Take one away, and most attacks run into nothing.

Meta has turned this into a [Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/). It counts *changing* something as part of the third point. An agent may have two of the three on its own. If it needs all three, a person supervises.

### The attacks
| Attack | Example |
|---|---|
| **Direct** | The user tries to talk the agent round |
| **Indirect** | Orders in web pages, e-mails, documents, images[^2302.12173] |
| **Leaking** | Data hidden in an image address the app loads automatically |
| **Poisoned tools** | Orders in the description of an [MCP](topic:mcp) server or [skill](topic:agent-skills) |
| **Poisoned memory** | Works again in every later conversation |
| **Supply chain** | Manipulated packages. The gateway [LiteLLM](tool:litellm) was hit twice in 2026, in March and [October](https://www.microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/) |
| **Passed on** | One fooled agent fools the next |
| **Exhaustion** | Endless loops at your expense |

### Defences that hold
| Principle | How |
|---|---|
| **Least rights** | Only the tools for *this* task, short-lived [keys](topic:agent-identity) |
| **Separate** | One part reads untrusted text and has no tools, another acts and sees only checked fields |
| **Fix the plan first** | Decide the steps *before* reading the untrusted text. CaMeL tracks where each value came from[^2503.18813] |
| **Approve** | [Ask](topic:human-in-the-loop) before anything that can't be undone, and show the real action |
| **Lock in** | [Sandbox](topic:agent-sandboxes), only permitted addresses |
| **Check in code** | Limits for amounts, recipients and folders |
| **Record** | Who did what, on whose behalf |
| **Test** | Attack yourself, for example with AgentDojo[^2406.13352] or [PyRIT](tool:pyrit) |

### Defences that only help
Detection filters ([Lakera](tool:lakera), [NeMo Guardrails](tool:nemo-guardrails)), models trained to resist, marking foreign text. They stop many attacks, never all. Researchers took 12 published defences, most of which had reported almost no successful attacks. Then they adapted their attacks to each one. Against most of them, more than 90% got through[^2510.09023]. So ask of every filter: was it tested by somebody who *knew* it? Use filters *in addition*. Newer work trains guards that watch an agent's entire course of action[^2611.41434].

### Before going live
```steps
List: Which data, which tools, which foreign content?
Combine: Do the dangerous three meet anywhere?
Cut: Remove one of them, or put an approval in between.
Attack: Let someone try to break it.
Prepare: Who switches it off, and how do you notice?
```

OWASP publishes lists of the ten most important risks, one for [language models](https://genai.owasp.org/home/resources/owasp-genai-llm-top-10-2026/) (new edition of 2026) and one for [agents](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) (December 2025). They make a good checklist. Tools for checking: [SkillSpector](tool:skillspector), [AI-Infra-Guard](tool:ai-infra-guard), [Agent Governance Toolkit](tool:agent-governance-toolkit).
# maths
**Why 99% isn't enough.** A filter stops an attack with probability $d$. An attacker tries $n$ times:

$$
P(\text{one gets through})=1-d^{\,n}
$$

With $d=0.99$: after 10 attempts 10%, after 100 63%, after 500 99.3%. In ordinary software a defence that fails one time in a hundred would be considered broken. Attackers choose their attempts, they don't draw them at random.

**Layers multiply, if they are independent.** Filter lets through $5\%$, the model falls for $20\%$ of these, approval overlooks $30\%$:

$$
0.05\cdot0.20\cdot0.30=0.3\%
$$

But two filters of the same construction are fooled by the same trick, and count as one.

**Damage is what you can limit.**

$$
\text{risk}=P(\text{success})\times\text{damage}
$$

You can't push the first factor to zero. The second you can: if the agent can only send to addresses in your own company, the damage of a successful leak is zero, whatever the model believes.

**Tracking where values come from.** Give every value a mark $\ell\in\{\text{trusted},\text{foreign}\}$. Whatever is calculated from it inherits the worst:

$$
\ell(f(a,b))=\max(\ell(a),\ell(b))
$$

The rule "the recipient of an e-mail must not be *foreign*" can then be checked by an ordinary program. No language model has to understand anything.
# wrong
> Our system prompt forbids it.

A prompt is a request, not a barrier. What an agent must never do has to be made *impossible* in code.
