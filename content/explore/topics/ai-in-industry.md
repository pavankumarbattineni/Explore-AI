# plain
On television, AI in business is a robot in a suit. In reality it's mostly boring. It reads invoices. It sorts emails. It predicts which machine will break down next week. It writes the notes while the doctor looks at the patient.

It's precisely the boring tasks where it's worthwhile. They occur a thousand times, cost time, and you can tell whether the result is right.

Many projects fail all the same, and seldom because of the technology. They begin with "We need AI" and not with a problem. Or they work in the demonstration, and nobody changes the way the work is done.

So the best first question isn't "Where can we use AI?" but "What annoys us every day, and how would we notice it's got better?"
# how
### By sector
| Sector | What works | Where care is needed |
|---|---|---|
| **Medicine** | Finding things in scans, writing notes, summarising files. In a [Swedish trial](https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases) with 106,000 women, breast screening with AI support found 29% more cancers, with 44% less reading work for the doctors | Diagnosis needs trials and approval. A model passed examination questions early on[^2212.13138], but an exam isn't a patient |
| **Finance** | Detecting fraud, reading documents, checking contracts. With its own language model: BloombergGPT[^2303.17564] | Credit decisions are regulated, reasons are required |
| **Law** | Searching, comparing contracts, first drafts | Courts have fined lawyers for invented rulings. One [collection](https://www.damiencharlotin.com/hallucinations/) counts over 2,400 cases worldwide with such inventions, as of December 2026 |
| **Education** | Explaining, practising, support for teachers | If the AI does the thinking, pupils learn less. In an [experiment](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education) in mathematics with nearly 1,000 pupils, they did 48% better while they had a chatbot, and 17% worse than the others in the exam without it. A version that gave hints largely avoided the harm |
| **Software** | Writing, testing, reviewing, modernising | See [coding agents](topic:coding-agents) and [AI and work](topic:ai-and-work) |
| **Manufacturing** | Visual inspection, predicting maintenance, planning | Rare faults are missing from the data |
| **Customer service** | Answering common questions, summaries for staff | There has to be a way to a person |
| **Trade** | Predicting demand, [recommendations](topic:recommender-systems), product texts | Wrong product information |
| **Agriculture, energy** | Weather, plant diseases, load on the grid | Local conditions |
| **Administration** | Forms, translation, finding files | [Fairness](topic:bias-fairness) and the right to object |

### Which technology for what?
Not everything is a chatbot. For tables use [tree ensembles](topic:tree-ensembles), for pictures [vision models](topic:computer-vision-tasks), for knowledge questions [RAG](topic:rag), for processes over several systems [agents](topic:agents), also as finished platforms such as [Agentforce](tool:salesforce-agentforce).

### From idea to use
```steps
Problem: One task that's frequent, expensive and checkable.
Baseline: Measure how long it takes today and how many errors occur.
Try: Two to six weeks with real data and the people who do it.
Compare: Against the baseline, including the time for checking.
Rebuild: Change the process, not only add a tool.
Operate: Somebody is responsible, quality is measured, there's a way back.
```

### Why pilots get stuck
| Reason | Remedy |
|---|---|
| No measure of success | Agree on a number beforehand |
| Data scattered or poor | Tidy first, see [data preparation](topic:data-preparation) |
| The staff weren't asked | Have them help design it |
| The last 10% is hardest | Plan for the human fallback |
| Data protection checked too late | At the table from day one |
| Figures from the seller | Your own comparison |

### How to read success stories
Compared with what? Who counted? Was the time for corrections included? Is it still running a year later? "40% more productive" in a company's press release isn't a study.
# maths
**Is it worthwhile?** A team processes 5,000 cases a month, 12 minutes each, at 40 euros an hour: 40,000 euros. With AI, checking takes 4 minutes, and in 10% of the cases everything has to be redone by hand:

$$
5{,}000\cdot\frac{4+0.1\cdot12}{60}\cdot40=17{,}333\text{ euros}
$$

plus, say, 2,000 for operation. The saving is 20,667 euros a month. With 120,000 euros for introducing it, it has paid for itself after 5.8 months.

**The sensitive part is the checking.** If it takes 9 minutes in place of 4, the saving drops to 4,000 euros, and it takes 30 months. So measure *this* number in the trial.

**Amdahl's law for work.** If writing takes only 30% of the time and gets 3 times as fast, the whole becomes faster by

$$
\frac1{0.7+\frac{0.3}3}=1.25
$$

25%, not 200%. The rest (meetings, coordination, waiting) becomes the bottleneck.

**Predicting maintenance.** An unplanned breakdown costs 50,000, a premature check 2,000. Checking is worth it from a breakdown probability of $\frac{2{,}000}{50{,}000}=4\%$. A model that's "only" 30% sure can therefore be very valuable.
# wrong
> First we need an AI strategy.

First you need *one* solved problem. A task that's frequent, costly and checkable teaches you more than fifty slides, and the strategy then writes itself.
