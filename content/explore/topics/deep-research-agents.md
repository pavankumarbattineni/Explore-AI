# plain
You give a research assistant a question and an afternoon. They consider what there is to find out, go to the library, read thirty sources, compare them, notice that two contradict each other, look further and write a report with footnotes.

**Deep research** agents do that in ten minutes to an hour. For getting into an unfamiliar subject that's a real gift.

But a report with fifty footnotes looks more impressive than it is. The sentence may say more than the source. The source may be an advertising page. The figure may come from 2021. And all of it is written in the same calm, confident tone.

So use such a report like one by a diligent but inexperienced assistant: as a very good start, whose important points you look up yourself.
# how
```steps
Clarify: What's it for? Which period, which region, how deep?
Plan: Break it down into sub-questions and show the plan.
Spread out: Several searchers each take one sub-question.
Read: Open the sources, keep notes with the passage and address.
Compare: Look for contradictions and gaps.
Dig deeper: Search again with what has been learned.
Write: First an outline, then the text, from the notes only.
Check: Does every footnote support its sentence?
```

### How they're built
| Component | Idea |
|---|---|
| **Lead and searchers** | One leads, several read in their [own windows](topic:multi-agent-systems) |
| **Notes outside the window** | So that nothing is lost over hours |
| **Different viewpoints** | STORM has imagined experts ask questions before writing[^2402.14207] |
| **Trained with real search** | Reinforcement learning on research tasks[^2504.03160] |
| **A separate citation checker** | Compares each sentence with its source |
| **Own documents** | Combine the web with your files |

### Typical mistakes
| Mistake | Countermeasure |
|---|---|
| The footnote doesn't support the sentence | Open it and look for the passage |
| Weak sources counted like strong ones | Prefer primary sources, show the kind of source |
| Ten pages that all copied from one | Trace back to the original |
| Out of date | State the date for every figure |
| Takes over the opinion in the question | Ask neutrally, demand counter-arguments |
| Far too long | Set a length and the reader |
| Gap not mentioned | Demand a section "What I couldn't find" |

### How often do the footnotes hold?
Less often than it looks. A study from May 2026 opened the sources cited by 14 models. With the strongest, over 94% of the links worked and over 80% led to a page on the subject. But only 39 to 77% of the statements were really supported by it. And more searching made that worse, not better[^2605.06635]. Another study found that 3 to 13% of the addresses had probably never existed[^2604.03173].

### How they're tested
BrowseComp asks questions whose answer is hard to find and easy to check[^2504.12516]. DeepResearch Bench judges whole reports, including whether the citations hold[^2506.11763].

### Tools
| Kind | Examples |
|---|---|
| **In chat programs** | [ChatGPT](tool:chatgpt), [Gemini](tool:gemini-app), [Claude](tool:claude-app), [Perplexity](tool:perplexity) |
| **Open, to run yourself** | [GPT Researcher](tool:gpt-researcher), [Local Deep Research](tool:local-deep-research), [STORM](tool:storm), [DeerFlow](tool:deer-flow) |
| **Only your sources** | [Gemini Notebook](tool:notebooklm) (formerly NotebookLM) |
| **Scientific papers** | [PaperQA](tool:paper-qa) |
| **Search for building your own** | [Tavily](tool:tavily), [Exa](tool:exa), see [web data](topic:web-data-for-ai) |

### A good order
Say who will read it and what will be decided with it. Name sources you trust and those you don't want. Limit the period. Ask for a table of contradictions and for a confidence rating per statement.
# maths
**How many footnotes are wrong?** If each citation is right with $q=0.92$, then of 50 on average

$$
50\cdot0.08=4
$$

are wrong, and the chance that *all* are right is $0.92^{50}=1.5\%$. A checker that finds $80\%$ of the wrong ones leaves $0.8$ on average.

**How many samples do you have to take?** Check 10 randomly chosen of 50 citations. If 4 are wrong, you miss all of them with probability

$$
\frac{\binom{46}{10}}{\binom{50}{10}}=39.7\%
$$

So a clean sample of 10 isn't proof. Better: check the 5 statements that your *decision* rests on.

**What is a covered topic?** Let there be $N$ relevant sources, and each searcher finds a random $30\%$. Four searchers find

$$
1-0.7^4=76\%
$$

if they search *differently*. With the same queries it stays at 30%. That's why different viewpoints bring more than more of the same.

**When two searchers agree,** you can estimate the total, as with counting fish. One finds 40, the other 30, and 12 are the same: $N\approx\frac{40\cdot30}{12}=100$. So both together, $40+30-12=58$, know a little over half.
# wrong
> Fifty references: so it must be reliable.

Five checked ones are worth more. The number of footnotes shows diligence, not accuracy.
