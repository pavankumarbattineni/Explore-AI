# plain
When cars came, there were no driving licences, no seat belts and no crash tests. All that came later, after arguments and after accidents. Today nobody misses the time before.

With AI we're in the middle of this phase. Everyone agrees that *some* rules are needed. Which ones is in dispute: too many could drive away progress, too few could harm people.

Regions have chosen different ways. Europe has one large law that asks: *How risky is the use?* A chatbot for recipes has hardly any duties, a program that selects job applicants has many. The USA has no comprehensive federal law but a growing number in the states. China has rules for particular services and for labelling. South Korea and Vietnam have broad laws too, since 2026.

This page gives you an overview as of 16 December 2026. It isn't legal advice, and some of it will already be different when you read it.
# how
### Europe: the AI Act
The law sorts by risk:

| Level | Examples | Consequence |
|---|---|---|
| **Forbidden** | Social scoring, manipulation, reading emotions at work or school, apps that undress people in pictures | Ban. Eight practices since February 2025, the ninth since December 2026 |
| **High risk** | Hiring, credit, exams, medicine, infrastructure | Risk management, documentation, human oversight |
| **Transparency** | Chatbots, deepfakes, generated media | People have to know, and generated content carries a machine-readable mark |
| **Minimal** | Spam filters, games | No new duties |

There's a separate part for **general-purpose models**, the ones behind the chatbots: documentation, a copyright policy and a public summary of the training data. Models under a free and open licence are let off most of the documentation. The very largest, open or not, also have to assess and reduce serious risks. A model counts as one of these when its training took more than $10^{25}$ calculations, unless its maker can show otherwise.

**Fines** go up to 35 million euros or 7% of worldwide yearly turnover for a forbidden practice, and up to 15 million or 3% for most other breaches. For large companies the higher figure is the limit.

**It reaches beyond Europe.** The law also covers providers elsewhere who offer their system in the EU, and cases where the system's results are used there.

### The timetable, after the amendment of July 2026
| From | What |
|---|---|
| February 2025 | Prohibitions |
| August 2025 | Duties for general-purpose models |
| August 2026 | Most transparency duties. The EU's AI Office can now fine the makers of general-purpose models |
| December 2026 | Ban on systems that make intimate pictures of people without their consent, or images of child abuse. Machine-readable marks, also for systems that were on the market before August 2026 |
| **December 2027** | High risk in the listed areas (moved back) |
| **August 2028** | High risk in products such as lifts, toys or medical devices (moved back) |

So only the part on high-risk uses was postponed. The bans, the rules for general-purpose models and most transparency duties already apply.

Sources: the [amending regulation](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) and the [Commission's overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

### United States
There's no general federal law. The states act themselves:

| State | What |
|---|---|
| **California** ([SB 53](https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/)) | Large developers have to publish how they handle serious risks and report incidents. Protects staff who speak up. In force since January 2026 |
| **New York** ([RAISE Act](https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models)) | Similar, with 72 hours to report an incident. From January 2027 |
| **Colorado** ([SB 26-189](https://leg.colorado.gov/bills/sb26-189)) | When software helps to decide about a job, a loan, a home or care, people have to be told. After a refusal they can ask for an explanation and a review by a person. From January 2027, though a court order in a lawsuit by xAI holds back enforcement for now |

Colorado's first law, of 2024, was broader. It was replaced in May 2026 before it ever applied.

A [presidential order](https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/) of December 2025 aims to push back state laws: it set up a group of government lawyers to challenge them in court and ties some federal money to them. An order on its own can't repeal a state law, and we found no federal law that does.

On hiring, the federal authority for equal opportunities, the EEOC, [voted in December 2026](https://www.eeoc.gov/newsroom/eeoc-approves-final-rule-rescinding-uniform-guidelines-employee-selection-procedures) to withdraw the selection standards in its old guidelines, and with them the "four-fifths rule". The ban on discrimination stays. See [bias and fairness](topic:bias-fairness).

### Elsewhere
| Country | Approach |
|---|---|
| **China** | Rules per subject. Public chatbots are registered, generated content carries a visible and a hidden [label](https://www.chinalawtranslate.com/en/ai-labeling/) (since September 2025), and AI companions have [rules of their own](https://www.lw.com/en/insights/2026/07/china-introduces-rules-for-ai-companion-and-emotional-interaction-services) (since July 2026) |
| **South Korea** | A [broad law](https://www.trade.gov/market-intelligence/south-korea-ai-basic-act) since January 2026, with duties for "high-impact" uses and labels. Fines are generally held back for at least the first year |
| **Vietnam** | A [broad law](https://www.lw.com/en/insights/ai-regulation-in-apac-diverging-approaches-across-the-region) with three levels of risk, since March 2026 |
| **Japan, Singapore** | Mostly guidelines and existing laws, no penalties made for AI |
| **United Kingdom** | No general AI law. The existing authorities apply their own rules |
| **India** | Guidelines, plus a labelling duty for platforms |

### Across borders
- **Standards you can adopt:** the *NIST AI Risk Management Framework* and ISO/IEC 42001. Many companies use them as a working basis. Both are voluntary.
- **Testing institutes:** the UK's [AI Security Institute](https://www.aisi.gov.uk/) and the American [CAISSI](https://www.nist.gov/caisi) (called CAISI until recently) test strong models, usually by agreement with the makers.
- **A treaty:** the Council of Europe's convention on AI and human rights was opened for signature in 2024. It needs five ratifications and wasn't in force at our last check.

### What a company does now
```steps
List: Where do we use AI? Including the tools staff brought along.
Sort: Which use affects people's rights, money or health?
Assign: Who's responsible? A name, not a department.
Document: Purpose, data, tests, limits, changes.
Inform: Users, staff and those affected.
Train: Help staff understand the tools they use. In the EU that's a duty.
Follow: Check twice a year what's changed.
```

### Where people argue
Should one regulate by **use** or by the **size** of the model? Who's liable when an open model is misused? Does regulation protect the citizens or mainly the large companies that can afford it? And who checks at all, with what expertise?
# maths
**Is a model over the line?** Some laws start at an amount of calculation. The EU's line for the largest models is $10^{25}$, California's is $10^{26}$. The calculation for training can be estimated from the number of weights $N$ and the number of training tokens $D$:

$$
C\approx 6\,N\,D
$$

Llama 3.1 with 405 billion weights was trained on about 15.6 trillion tokens[^2407.21783]:

$$
6\cdot 4.05\cdot10^{11}\cdot 1.56\cdot10^{13}\approx 3.8\cdot10^{25}
$$

That's over the European line and under the Californian one. For a [mixture of experts](topic:mixture-of-experts), $N$ is only the part that's active for each token.

**The weakness of such a line:** it measures effort, not ability. Better data and methods reach the same ability with less calculation, and long thinking when answering isn't in the formula at all. The EU can therefore also name a model below the line, and change the line itself.
# wrong
> That only concerns the big AI companies.

Whoever *uses* AI has duties too: an employer who filters applications, a bank that assesses credit, a clinic with a diagnostic system. Often these are the stricter ones.
