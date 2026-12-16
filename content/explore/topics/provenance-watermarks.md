# plain
A banknote protects itself in two ways. It has a watermark *in the paper*, and it has a number that the bank knows.

Digital pictures and texts need something similar, now that anybody can generate anything in seconds. There are three ways. A **letter of origin** travels with the file: which camera, which edits, whether AI was involved. A **watermark** is hidden in the content itself, invisible to people. And a **detector** looks at a thing and guesses.

The first two are good but can be removed. The third is the most popular and the least reliable. It's the one that accuses students who wrote every word themselves.

The smartest way round is the reverse: not chasing every fake, but being able to *prove* what's real.
# how
### The three ways
| | **Letter of origin** (C2PA) | **Watermark** | **Detector** |
|---|---|---|---|
| What | Signed record in the file | Signal in pixels, sound or word choice | Guesses from style |
| Works for | Everything that takes part | Whatever its maker marked | Anything, supposedly |
| Survives a screenshot? | No | Often | Yes |
| Wrong accusations | Practically none | Very rare | **Frequent** |
| Weakness | Is lost when uploading | Open models can leave it out | New models, short or edited text |

Examples: [C2PA Content Credentials](tool:c2pa) for pictures and video, [SynthID](tool:synthid) from Google for pictures, sound, video and text.

The two work best together: the letter carries the details, the watermark survives when the letter is lost. [OpenAI does both](https://openai.com/index/advancing-content-provenance/) since May 2026. Its pictures carry C2PA data and Google's SynthID, sound followed in July, and text in the EU in October. A public page checks whether something came from its tools. If it finds nothing, that proves nothing: the mark may have been removed, or the fake may come from elsewhere.

### How the letter of origin works
```steps
Take: The camera signs the photo with a key in the device.
Edit: Each program adds what it did and signs again.
Publish: The website shows the history.
Check: The signature shows whether anything was changed afterwards.
```

It proves *who* claims something and that nothing was altered. It doesn't prove that the scene is true: you can also photograph a screen.

### How a text watermark works
Before each word, a secret key divides the vocabulary into green and red. The model prefers green a little. Nobody notices while reading. Whoever has the key counts the greens[^2301.10226]. This works badly where there's no choice, for example with formulas, code and short answers. And somebody who has the text reworded by another model wipes it out.

### Why text detectors are dangerous
They look for smooth, predictable text. But that's also how people write who've learned the language later[^2304.02819], who keep to a form, or who simply write clearly. A false accusation can cost a degree. OpenAI [withdrew its own detector](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/) in 2023 because it was too inaccurate, and several universities, such as [Waterloo](https://uwaterloo.ca/associate-vice-president-academic/discontinuing-use-ai-detection-functionality-turnitin), have switched theirs off. Better for schools: look at drafts, talk about the work, set tasks differently.

### What you can do
- **As a publisher:** sign originals, label AI content, keep the source files.
- **As a reader:** search for the first place of publication, reverse image search, ask who's publishing it.
- **In law:** some countries require marks. In the EU, AI systems have to mark what they generate in machine-readable form: new ones since August 2026, older ones since December 2026. A voluntary [code of practice](https://digital-strategy.ec.europa.eu/en/faqs/code-practice-transparency-ai-generated-content) describes how. More under [AI policy](topic:ai-policy).

See also [deepfakes](topic:deepfakes).
# maths
**Counting green words.** With $T$ words, of which $g$ are green, and a green share $\gamma$ without a watermark:

$$
z=\frac{g-\gamma T}{\sqrt{T\gamma(1-\gamma)}}
$$

| Text | $g$ of $T$, $\gamma=0.5$ | $z$ | By chance |
|---|---|---|---|
| Marked, 200 words | 130 | 4.24 | 1 in 90,000 |
| Marked, 25 words | 16 | 1.4 | 1 in 12 |
| Half rewritten | 115 | 2.12 | 1 in 59 |

The signal grows only with $\sqrt T$. Short texts can't be proved.

**Why even a good detector accuses unjustly.** 1,000 essays, 100 of them by AI. The detector finds 80% of them and raises a false alarm with 5% of the others:

$$
\frac{80}{80+45}=64\%
$$

36 of 100 accused are innocent. If only 2% of the essays were by AI, it would be 75%.

**Signatures** work with a pair of keys. The device calculates $s=\text{Sign}_{\text{secret}}(\text{hash}(x))$, and anyone can check it with the public key. If *one* pixel changes, the hash changes completely and the check fails. That's the strength, and the reason why a separate record of every permitted edit is needed.
# wrong
> The AI detector proves that this student cheated.

It proves nothing. It supplies a guess, with frequent mistakes, and those hit people writing in a second language particularly often.
