# plain
A student reads every book in the library and later writes one of their own. That's allowed, it's called education. Another copies a book and sells it. That's forbidden.

Where does an AI belong that has read millions of books? Like the student, say the companies. It has learned and doesn't copy. Like the copier, say many authors: my work was used without asking and without paying, and now the machine competes with me.

Both comparisons limp. The courts are only just deciding, and they decide differently: depending on the country, on how the works were obtained, and on what comes out at the end.

This page orders the questions. It isn't legal advice.
# how
### Five questions that get mixed up
| Question | It's about |
|---|---|
| **1. Input** | Was it allowed to copy works for training? |
| **2. Source** | Were they bought, freely accessible, or from a pirate site? |
| **3. Looking things up** | May a chatbot fetch an article live and retell it in its answer? |
| **4. Output** | Is the result too close to a particular work? |
| **5. Ownership** | Who owns what the AI produces? |

### Training: how things stand (16 December 2026)
| Region | Position |
|---|---|
| **USA** | The question is whether it's *fair use*, and it's decided case by case. No appeals court has ruled on chatbots yet |
| **EU** | Text and data mining is allowed if the access was lawful and the rights holder hasn't objected in a machine-readable way. Makers of general-purpose models need a copyright policy and have to publish a summary of their training data, see [AI policy](topic:ai-policy) |
| **United Kingdom** | Undecided. In March 2026 the government [dropped](https://www.osborneclarke.com/insights/opted-out-uk-government-moves-away-preferred-position-ai-and-copyright-following-report) its earlier favourite, an exception with an opt-out, and chose nothing in its place |
| **Japan** | Broadly permissive, except where the owner's interests are unreasonably harmed. A voluntary code of August 2026 asks for openness about training data |
| **India** | Undecided. A government paper proposes a compulsory licence with payments to authors. It isn't law |
| **China** | No general rule yet. Courts decide case by case |

### The rulings to know
| Case | What the court said |
|---|---|
| **Bartz v. Anthropic** (USA, June 2025) | Training on books was fair use. Keeping pirated copies was not. The [settlement](https://www.anthropiccopyrightsettlement.com/) of 1.5 billion dollars got final approval in July 2026 |
| **Kadrey v. Meta** (USA, June 2025) | Fair use in this case, because the authors hadn't shown harm to their market. The judge said others might |
| **Thomson Reuters v. Ross** (USA, September 2026) | The [first appeals court ruling](https://www2.ca3.uscourts.gov/opinarch/252153p.pdf) on AI training: not fair use. It was a legal search engine that competed with the original, and the court pointed out that it wasn't generative AI |
| **GEMA v. OpenAI** and **GEMA v. Suno** (Germany, November 2025 and July 2026) | Song lyrics and songs that a model has memorised and gives back infringe rights. The mining exception doesn't cover that. Both are rulings of a first court, and OpenAI has appealed. In the USA, Universal and Sony sued Suno a second time in September 2026, according to the [trade press](https://www.musicbusinessworldwide.com/universal-and-sony-sue-suno-for-a-second-time-claiming-platforms-v6-models-are-the-fruit-of-the-same-poisoned-tree/) |
| **Getty Images v. Stability AI** (United Kingdom, December 2026) | The [appeals court](https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599) rejected Getty's claim: a model that contains no copy of the pictures isn't itself an illegal copy. Whether the training was allowed wasn't decided, because it took place abroad |
| **ANI v. OpenAI** (India, July 2026) | No ban for now. The court leaned towards allowing the training, but the trial is still to come |

Notice the pattern: what counts is less "AI, yes or no" than how the copies were obtained, whether the model gives them back, and whether the result competes with the original. The big case of the *New York Times* and others against OpenAI and Microsoft is waiting for a ruling.

### Looking things up
Many chatbots fetch pages while they answer ([RAG](topic:rag)). That's a separate act from training, with its own lawsuits. In November 2026 an adviser to the EU's highest court [suggested a line](https://curia.europa.eu/site/jcms/p1_1000088855): retelling the *facts* of a news article is free. It can infringe the publisher's rights if the chatbot got round a paywall, or if its answer repeats the article's wording so recognisably that nobody needs the original. The court itself hasn't ruled yet.

### Output
Style as such isn't protected in most countries, a concrete work and often a character are. You run a risk if you ask *specifically* for a protected character, or if the model has [memorised](topic:training-data) a text and reproduces it.

### Who owns the result?
In the USA protection requires **human creation**. The Supreme Court left that rule in place in March 2026 when it declined to hear a case about a picture made by a machine alone. A prompt by itself is generally not enough either, says the [Copyright Office](https://www.copyright.gov/ai/). Selecting, arranging and reworking can be protected, for exactly that part. Elsewhere it's sometimes different. And always read the provider's terms of use.

### Voice and face
These are separate rights. Permission for a photo isn't permission for a [voice clone](topic:text-to-speech). See [deepfakes](topic:deepfakes).

### Saying no, in a way machines can read
| Way | What it does | Its limit |
|---|---|---|
| `robots.txt` | Names crawlers that should stay away | A request, not a lock. Copies of your work on other sites aren't covered |
| **Separate names for AI** | Google, for example, lets you refuse AI use (`Google-Extended`) and stay in the search results | Every company has its own |
| [RSL](https://rslstandard.org/rsl) | Adds licence terms and prices to `robots.txt` | Young, and the large AI companies haven't promised to follow it |
| **AI preferences** (IETF) | A common signal for "don't train on this" | Still a draft |
| **Paywall or login** | A real barrier | Fewer readers |

None of these removes a work from a model that has already been trained.

### Practical ways
| You are | You can |
|---|---|
| **An author** | Reserve rights as shown above, register works, join a collecting society, license collectively |
| **A company** | Choose providers with clear sources and indemnity, for example [Firefly](tool:adobe-firefly), check important output, document the human part |
| **A developer** | Record the source and licence of every data set, respect objections, remove duplicates, filter output for literal copies |

```steps
Source: Where does the material come from, and may I use it for this?
Person: Is somebody recognisable, and have they agreed?
Result: Does it resemble a known work?
Record: Note the model, the date, the prompt and your own contribution.
```

### What's fair?
The law isn't the only question. Models live from the work of millions of people. Ideas for sharing: licence agreements, collective payments as with radio, opt-in in place of opt-out, naming sources. Which of these succeeds is open.
# wrong
> It's on the internet, so it's free to use.

Public means you may *look at* it. Copying, changing and selling are separate rights, and they still belong to the person who made it.
