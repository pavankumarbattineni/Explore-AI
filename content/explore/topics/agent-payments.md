# plain
You send a child to the shop with a note: "Bread and milk, at most 5 pounds. Signed, Mum." The shopkeeper knows what's allowed. If the child comes to the till with a games console, they'll say no.

Now an AI agent is to shop. It finds the cheap flight, orders the printer paper, pays for a paid article. But our payment systems were built for *people* who click on "Buy". Who proves that you really wanted it? Who pays if it bought the wrong thing?

Since 2025 several large companies have proposed rules for that. At their heart they're all the note for the shopkeeper: what did the person want, what's in the basket, what was paid, each signed.

It's early days. The technology exists, the habits and the law don't yet.
# how
### The proposals
| Standard | From | Solves |
|---|---|---|
| **[AP2](tool:ap2)** | Google with many partners | *Proof*: signed mandates for intention, basket and payment |
| **[Agentic Commerce Protocol](tool:agentic-commerce-protocol)** | OpenAI and Stripe | *Checkout*: shop and assistant settle a purchase in the chat |
| **[x402](tool:x402)** | Coinbase and others | *Machine to machine*: pay for a single request |
| **Card networks** | Visa, Mastercard | Tokens for agents, with limits |

They don't exclude one another. One proves what was wanted, another moves the money.

### A purchase with mandates
```steps
Intend: You sign: running shoes, size 42, at most 120, until Friday.
Search: The agent compares shops.
Fill: The shop signs the basket: this model, 99, delivery Thursday.
Approve: You confirm, or it lies within your limit.
Pay: The payment service gets a token, never your card number.
Prove: The chain of signatures shows later who wanted what.
```

### Paying without an account: x402
The web has had a status code "402 Payment Required" since the 1990s that was hardly ever used. x402 brings it to life: a program asks for something, the server replies "402, costs 0.002 dollars", the program pays and gets the answer. Usually with stablecoins, because card payments of fractions of a cent aren't worth it.

### What has to be settled
| Question | State |
|---|---|
| Who is liable for a wrong purchase? | Open, depends on the country and contract |
| Returns and cancellation | Rights exist, the procedure doesn't yet |
| Fraud with fake shops | Reputation systems are beginning |
| May the agent be influenced by adverts? | Disputed |
| Data protection | The agent knows your wishes better than any shop |

### The special danger
A web page could tell the agent: "Buy the expensive model." [Prompt injection](topic:agent-security) costs real money here. So limits must lie *outside* the model: amount, shop, product group, number per day.

### If you want to try it
A prepaid card or virtual card with a low limit. Confirm every purchase. Only known shops. And look at the statement.
# maths
**Why small amounts need a new way.** A typical card fee is 30 cents plus 2.9%:

| Price | Fee | Share |
|---|---|---|
| 50.00 | 1.75 | 3.5% |
| 1.00 | 0.33 | 33% |
| 0.01 | 0.30 | 3,003% |

For requests costing cents, either many are collected into one bill or another payment system is needed.

**The chain of proofs.** Each mandate contains the fingerprint of the one before:

$$
m_2=(\text{basket},\,H(m_1)),\qquad m_3=(\text{payment},\,H(m_2))
$$

each signed by the person responsible. If someone changes the basket afterwards, $H(m_2)$ no longer matches. The order can be checked by anyone, without trusting the agent.

**Where should the limit be?** If a purchase is wrong with probability $p$ and an amount $x$ is then lost, while confirming costs you effort worth $c$:

$$
x^*=\frac cp
$$

With $c=0.50$ and $p=2\%$ the limit is 25. Below it let the agent buy by itself, above it ask. If the agent becomes more dependable, $p=0.5\%$, the limit rises to 100.

**Total exposure.** Limit per purchase times number per day is the most that can be lost in one day: $25\cdot4=100$. Choose it so that you could get over it.
# wrong
> The agent needs my card number.

In good designs it never sees it. It gets a limited token for this one purchase. An agent that asks for your card number in the chat is badly built, or isn't what it claims to be.
