# plain
A good travel agency books flights with any airline. If one is on strike, you fly with another. You get one bill, and somebody makes sure you don't exceed your budget.

A **model gateway** is this travel agency for AI. Your programs all talk to a single place, and that forwards the request: to this provider or that one, to a large model or a small one. If one fails, it takes another. It knows who has used how much.

That's convenient, and it becomes valuable as soon as several teams or several models are involved.

But whoever handles all the bookings also has all the credit cards. In 2026 a widely used gateway was manipulated twice by attackers. So a convenient central place must be looked after especially carefully.
# how
### What a gateway does
| Task | Benefit |
|---|---|
| **One interface** | Change the model without rewriting the program |
| **Fallback** | If one provider fails, the next takes over |
| **Distribution** | Spread the load over several keys and regions |
| **Budgets** | Per team, person or feature |
| **Rules** | Which models, which data may go out? |
| **Cache** | The same question isn't paid for twice |
| **Log** | Everything in one place, see [observability](topic:llm-observability) |
| **[Guardrails](topic:guardrails)** | Check inputs and outputs |
| **Tools too** | Newer gateways also control which [MCP servers](topic:mcp) an agent reaches |

### Routing: which model for which question?
| Way | Idea |
|---|---|
| **By rules** | Translations to A, code to B, customer data only to C |
| **By difficulty** | A small model judges first |
| **Learned** | RouteLLM learned from comparisons where the small one is enough[^2406.18665] |
| **As a cascade** | First the cheap one, and only if it's unsure the expensive one[^2305.05176] |
| **By meaning** | [Semantic Router](tool:semantic-router) compares with example questions |
| **By price, speed or place** | The currently best host of the same model |

```steps
Ask: The request arrives with team, purpose and limits.
Check: Budget, permission, sensitive content.
Cache: Has exactly this been answered already?
Choose: Rule or router picks the model.
Send: With a time limit, and the next one on failure.
Record: Cost, duration, result.
```

### The choices
| Kind | Tools |
|---|---|
| **Open, to run yourself** | [LiteLLM](tool:litellm), [Bifrost](tool:bifrost), [New API](tool:new-api), [Plano](tool:plano) |
| **Access to hundreds of models** | [OpenRouter](tool:openrouter), [Vercel AI Gateway](tool:vercel-ai-gateway) |
| **With extensive management** | [Portkey](tool:portkey), [Kong](tool:kong-ai-gateway), [Cloudflare](tool:cloudflare-ai-gateway) |
| **In Kubernetes** | [Agent Router](tool:envoy-ai-gateway) (called Envoy AI Gateway until September 2026), [agentgateway](tool:agentgateway), [Higress](tool:higress) |

Owners change here too. Portkey has belonged to Palo Alto Networks since May 2026, and its open version has had no changes since then, as of December. Stripe agreed in August to buy OpenRouter, and press reports say the deal closed in November.

### Operate it safely
In March and [October 2026](https://www.microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/) manipulated versions of the LiteLLM package were published. The second time, merely starting Python on an affected computer could be enough to run the thief's code. Lessons from it: fix versions and check their fingerprints, don't install updates on the same day, give the gateway its own keys with limits, change them regularly, and don't keep logs with contents longer than necessary.

### Semantic cache: careful
It returns stored answers to *similar* questions. "How do I cancel?" and "How do I cancel without notice?" are similar, and the answers are different. Use it only for harmless, general questions with a strict threshold.

### Do you need one?
One model, one program: no. A small function of your own that encapsulates the call is enough. From several teams, several providers or high demands on reliability: yes.
# maths
**What routing saves.** If a share $f$ goes to a model with price ratio $r$:

$$
\text{cost}=(1-f)+f\,r
$$

With $f=0.7$ and $r=0.1$: $0.3+0.07=37\%$.

**What does it cost in quality?** If the large one solves 92%, the small one solves 90% of the *easy* questions, and the router sends $5\%$ hard ones by mistake to the small one, which solves only 50% of those, the total has to be weighed up:

| Share | Goes to | Solved |
|---|---|---|
| 65% easy | small | 90% |
| 5% hard, misdirected | small | 50% |
| 30% | large | 92% |

$$
0.65\cdot0.90+0.05\cdot0.50+0.30\cdot0.92=88.6\%
$$

3.4 points fewer for 63% less money. Whether that's a good deal is decided by what a mistake costs you.

**A cascade pays if** the share $a$ that the cheap one may keep is large enough:

$$
c_{\text{small}}+(1-a)\,c_{\text{large}}<c_{\text{large}}\;\Leftrightarrow\;a>\frac{c_{\text{small}}}{c_{\text{large}}}
$$

At a tenth of the price, 10% is enough. But in the remaining cases the person waits twice.

**Reliability.** Two independent providers with $99.5\%$ each: $1-0.005^2=99.9975\%$, one minute of failure a month in place of 3.6 hours. The gateway itself mustn't fail more often than that, though.
# wrong
> Behind a gateway, models are interchangeable.

The *call* is interchangeable, the behaviour isn't. Prompts, tool use, limits and quirks differ. Test every model you may fall back on with your own cases *before* you need it.
