# plain
You send a courier to collect a parcel. You give them a note: "This person may collect parcel 4711 today." Signed, dated. You don't give them your passport, and certainly not your house keys.

With AI agents people often do just that. The agent logs in with *your* password and can then do everything you can. And if something happens, the log only says it was you.

**Agent identity** means bringing the note back. The agent gets a name of its own. It gets a permit that says for whom it acts, what it may do and until when. And every action is written down with all of that.

It sounds like bureaucracy. But it's the only way of being able to answer a simple question afterwards: who did that, and who allowed it?
# how
### Three questions
| Question | Technical term | Answer for an agent |
|---|---|---|
| **Who are you?** | Authentication | An identity of its own, not a shared password |
| **What may you do?** | Authorisation | A narrow, temporary permit |
| **For whom?** | Delegation | The person who gave the order, recorded with it |

### How delegation works
```steps
Ask: The agent needs the calendar and says what for.
Agree: The person sees in plain words what is requested, and consents.
Issue: The service issues a token: this agent, this person, read only, one hour.
Use: The agent shows the token on every call.
Check: The service compares the rights of the agent *and* the person.
Record: Agent, person, action, time.
Withdraw: The person can revoke it at any time.
```

Usually **OAuth 2.1** lies underneath. [MCP](topic:mcp) prescribes it for remote servers. A research paper describes how existing standards can be extended for verifiable delegation to agents[^2501.09674].

### The rules
- **Never more than the person.** The agent may do at most what both are allowed to do.
- **Narrow:** "read calendar", not "everything at Google".
- **Short:** minutes to hours, not years.
- **The secret never goes to the model.** The harness inserts it when calling. What isn't in the window can't be talked out of it.
- **For the recipient only:** a token for service A is worthless with service B.
- **Extra consent** for dangerous steps.

### The variants
| Situation | Solution |
|---|---|
| Agent acts for *one* person | Delegated token |
| Agent works by itself, for example at night | Its own workload identity with few rights |
| Agent commissions a sub-agent | Pass on a *weakened* token |
| Agent must use an old website | Password store that fills in the field without showing it |
| Agent of another company | A signed [agent card](topic:agent-protocols), contracts |

### Tools
[Arcade](tool:arcade), [Composio](tool:composio) and [Nango](tool:nango) manage logins to many services. [Amazon Bedrock AgentCore](tool:bedrock-agentcore) contains an identity service. The [Agent Governance Toolkit](tool:agent-governance-toolkit) enforces rules.

### Where the standards stand
As of December 2026:

| For | State |
|---|---|
| **Agents in general** | A [draft of the IETF](https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/), last changed in November 2026. It invents nothing new but describes how OAuth and workload identities fit together for agents |
| **Companies** | With an [MCP extension](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization) the company's own login system decides in one place who may reach which server |
| **Visitors to websites** | *Web Bot Auth*: an agent signs its requests, so a site can tell it from an impostor. An [IETF group](https://datatracker.ietf.org/wg/webbotauth/about/) is working on it, and [Cloudflare](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/) already accepts it |
| **United States** | The standards institute NIST started an [initiative for agents](https://www.nist.gov/caisi/ai-agent-standards-initiative) in February 2026 |

Still open: how does a service recognise at the end of a chain of four agents what the *person* really wanted?
# maths
**Rights as sets.** With the person's rights $R_P$, the agent's $R_A$ and those agreed for this task $R_T$:

$$
R_{\text{effective}}=R_P\cap R_A\cap R_T
$$

Example: person {read, write, delete}, agent {read, write, send}, task {read}. Result: {read}. In a chain of agents it can only ever get smaller: $R_1\supseteq R_2\supseteq R_3$.

**Why a short life helps.** If a token is stolen at a random time during its validity $T$, the thief can use it on average for $T/2$. One year means half a year of access. One hour means 30 minutes.

**What a signature proves.** The issuer signs the content $m$ with a secret key, and anyone can check with the public one:

$$
\sigma=\text{Sign}_{sk}(H(m)),\qquad\text{Verify}_{pk}(m,\sigma)\in\{\text{yes},\text{no}\}
$$

Change one letter, "read" to "write" for example, and the fingerprint $H(m)$ changes completely and the check fails. So an agent can't extend its own permit.

**How long does it take to notice?** With individual identities, a fault can be traced to *one* of 40 agents directly. With one shared account, all 40 have to be examined, and all 40 have to be shut off when it's withdrawn.
# wrong
> One account for all agents is simpler.

It's simpler until something happens. Then nobody knows who it was, and you can only switch off all of them or none.
