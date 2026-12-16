# plain
You send a child to the shop with a note: "Bread and milk, at most 5 pounds. Signed, Mum." The shopkeeper knows what's allowed. If the child comes to the till with a games console, they'll say no.

Now an AI agent is to shop. It finds the cheap flight, orders the printer paper, pays for a paid article. But our payment systems were built for *people* who click on "Buy". Who proves that you really wanted it? Who pays if it bought the wrong thing?

Since 2025 several large companies have proposed rules for that. At their heart they're all the note for the shopkeeper: what did the person want, what's in the basket, what was paid, each signed.

It's early days. The technology exists, the habits and the law don't yet.
# how
### The proposals
| Standard | From | Solves |
|---|---|---|
| **[AP2](tool:ap2)** | Google, given to the [FIDO Alliance](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/) in April 2026 | *Proof*: signed mandates for the basket and for the payment |
| **[Universal Commerce Protocol](tool:universal-commerce-protocol)** (UCP) | Google, Shopify and large retailers, since January 2026. Amazon, Meta, Microsoft and Stripe joined later | *The whole visit to the shop*: search, basket, checkout |
| **[Agentic Commerce Protocol](tool:agentic-commerce-protocol)** | OpenAI and Stripe | *Shop and assistant*: product lists and checkout |
| **[x402](tool:x402)** | Begun by Coinbase, with a [foundation of its own](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications) since July 2026 | *Machine to machine*: pay for a single request |
| **[Machine Payments Protocol](tool:machine-payments-protocol)** | Stripe and Tempo | The same purpose as x402 |
| **Card networks** | Visa, Mastercard | Tokens for agents, with limits |

They don't exclude one another. One proves what was wanted, another moves the money. UCP, for example, can use AP2 for the proof.

Paying inside the chat has turned out harder than expected. In [March 2026](https://openai.com/index/powering-product-discovery-in-chatgpt/) OpenAI stepped back from its own checkout in ChatGPT. Shops may use theirs again, and the chat concentrates on finding products.

### A purchase with mandates
```steps
Intend: You say what you want: running shoes, size 42, at most 120, until Friday.
Search: The agent compares shops.
Fill: The shop signs the basket: this model, 99, delivery Thursday.
Approve: You sign this basket and this payment. Or you signed the limits beforehand, and the agent signs within them.
Pay: The payment service gets a token, never your card number.
Prove: The signatures and receipts show later who wanted what.
```

### Paying without an account: x402
The web has had a status code "402 Payment Required" since the 1990s that was hardly ever used. x402 brings it to life: a program asks for something, the server replies "402, costs 0.002 dollars", the program pays and gets the answer. Usually with stablecoins, because card payments of fractions of a cent aren't worth it.

### What has to be settled
| Question | State |
|---|---|
| Who is liable for a wrong purchase? | Mostly open when *your* agent errs. It depends on the country and contract. For the other side the UK has been clear since March 2026: a company answers for its AI agents [as it does for its staff](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents/complying-with-consumer-law-when-using-ai-agents) |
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

**Tying the proofs together.** The shop signs the basket $b$. Both mandates of AP2 then contain its fingerprint $H(b)$:

$$
m_{\text{basket}}=(\text{consent},\,H(b)),\qquad m_{\text{payment}}=(\text{amount, method},\,H(b))
$$

each signed by you, or by the agent within limits you signed. If someone changes the basket afterwards, $H(b)$ no longer matches, and both mandates are worthless. The shop and the bank can check that without trusting the agent.

**Where should the limit be?** If a purchase is wrong with probability $p$ and an amount $x$ is then lost, while confirming costs you effort worth $c$:

$$
x^*=\frac cp
$$

With $c=0.50$ and $p=2\%$ the limit is 25. Below it let the agent buy by itself, above it ask. If the agent becomes more dependable, $p=0.5\%$, the limit rises to 100.

**Total exposure.** Limit per purchase times number per day is the most that can be lost in one day: $25\cdot4=100$. Choose it so that you could get over it.
# wrong
> The agent needs my card number.

In good designs it never sees it. It gets a limited token for this one purchase. An agent that asks for your card number in the chat is badly built, or isn't what it claims to be.
