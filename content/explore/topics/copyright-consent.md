# plain
A student reads every book in the library and later writes one of their own. That's allowed, it's called education. Another copies a book and sells it. That's forbidden.

Where does an AI belong that has read millions of books? Like the student, say the companies. It has learned and doesn't copy. Like the copier, say many authors: my work was used without asking and without paying, and now the machine competes with me.

Both comparisons limp. The courts are only just deciding, and they decide differently: depending on the country, on how the works were obtained, and on what comes out at the end.

This page orders the questions. It isn't legal advice.
# how
### Four questions that get mixed up
| Question | It's about |
|---|---|
| **1. Input** | Was it allowed to copy works for training? |
| **2. Source** | Were they bought, freely accessible, or from a pirate site? |
| **3. Output** | Is the result too close to a particular work? |
| **4. Ownership** | Who owns what the AI produces? |

### Training: how things stand (December 2026)
| Region | Position |
|---|---|
| **USA** | The question is whether it's *fair use*. In 2025 two trial courts thought training language models on books was fair in their cases, one of them *not* the storing of pirated copies. This led to a settlement of 1.5 billion dollars. In September 2026 an appeals court ruled against fair use for the first time, in a case about a *non-generative* legal search engine. For chatbots no appeals court has decided yet |
| **EU** | Text and data mining is allowed unless the rights holder has objected in a machine-readable way. Providers need a copyright policy. A Munich court found in 2025 that song lyrics memorised in a model infringe rights |
| **United Kingdom** | Undecided. In 2025 a court rejected most of a picture agency's claims against an image generator, without settling the training question |
| **Japan** | Broadly permissive, except where the owner's interests are unreasonably harmed |

### Output
Style as such isn't protected in most countries, a concrete work and often a character are. You run a risk if you ask *specifically* for a protected character, or if the model has [memorised](topic:training-data) a text and reproduces it.

### Who owns the result?
In the USA protection requires **human creation**. A prompt alone is generally not enough there. Selecting, arranging and reworking can be protected, for exactly that part. Elsewhere it's sometimes different. And always read the provider's terms of use.

### Voice and face
These are separate rights. Permission for a photo isn't permission for a [voice clone](topic:text-to-speech). See [deepfakes](topic:deepfakes).

### Practical ways
| You are | You can |
|---|---|
| **An author** | Reserve rights in a machine-readable way, block crawlers (`robots.txt`), register works, license collectively |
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
