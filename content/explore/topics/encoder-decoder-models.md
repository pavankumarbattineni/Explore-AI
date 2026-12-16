# plain
An interpreter at a conference listens to a whole sentence and then speaks. Listening and speaking are separate skills, joined by what was understood.

An **encoder-decoder** model is built like that. One half reads the input, forwards and backwards, as often as it likes. The other half writes the output word by word, and looks over at the reader's notes whenever it needs to.

This suits jobs with a clear input and a clear output: translate this, summarise that, write down what was said in this recording.

Chatbots mostly use a simpler design with only the writing half, which also reads. One half is easier to build and to grow. But where the input and the output are very different things, such as sound and text, the pair is still the natural choice.
# how
The encoder sees the whole input. The decoder writes left to right, and a third kind of layer, **cross-attention**, connects them: the query comes from the decoder, the keys and values from the encoder.

### Two well-known models
| | [T5](model:t5) | [BART](model:bart) |
|---|---|---|
| Training exercise | Remove short spans and write them back[^1910.10683] | Damage the text in several ways and repair it[^1910.13461] |
| Idea | *Every* task is text in, text out: "translate English to German: …" | One model for understanding and writing |
| Good at | Any defined task | Summaries |

T5's paper is worth reading for its method alone. It changed one thing at a time, the architecture, the exercise, the data, the size, and measured each.

### Ways to damage a text
**Token masking** hides words. **Span corruption** removes runs of words. **Deletion** removes them without leaving a mark. **Sentence shuffling** mixes the order. **Rotation** starts in the middle. BART found that removing spans plus shuffling worked best.

### Where the design lives on
- **Speech:** [Whisper](model:whisper) reads sound and writes text. See [speech to text](topic:speech-to-text).
- **Translation:** NLLB covers about 200 languages. Its 2026 successor reads more than 1,600[^2603.16309].
- **Adapted chat models:** T5Gemma 2 turns the decoder-only Gemma 3 into an encoder-decoder that also reads pictures. It was trained on texts of 16,000 tokens and still improves up to 128,000, which its makers put down to the separate reading half[^2512.14856].
- **Image generation:** the encoder of T5 reads your prompt for several [picture models](topic:image-generation). Newer ones often use a chat model for this.
- **Document reading:** picture in, text or tables out.
- **Long inputs:** recent work returns to a separate reading part, because reading can then use fewer resources than writing. [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) is one example.

### Choosing
| | Encoder-decoder | Decoder-only |
|---|---|---|
| Fixed input, separate output | Strong | Fine |
| Open conversation | Awkward: the input keeps growing | Natural |
| Reading in both directions | Yes | No |
| Reuse of earlier work | Encode once, write many times | [Prefix caching](topic:cache-engineering) |
| Tools and tuning | Fewer | Nearly everything |
# maths
**Cross-attention.** With decoder states $S$ and encoder output $H$:

$$
\text{softmax}\left(\frac{(SW_Q)(HW_K)^\top}{\sqrt{d_k}}\right)HW_V
$$

There is no mask, because the whole input is known. $HW_K$ and $HW_V$ are computed once and reused for every written word.

**Span corruption, by example.** From "Thank you for inviting me to your party last week" T5 makes

- input: `Thank you <X> me to your party <Y> week`
- target: `<X> for inviting <Y> last <Z>`

The target is short, so each training step is cheap. T5 removes 15% of the tokens in spans with an average length of 3.

**Comparing the cost of attention.** For input length $n$ and output length $m$, the number of token pairs is

$$
\underbrace{n^2}_{\text{encoder}}+\underbrace{\tfrac{m^2}2}_{\text{decoder}}+\underbrace{nm}_{\text{cross}}\qquad\text{against}\qquad\underbrace{\tfrac{(n+m)^2}2}_{\text{decoder only}}
$$

For a long input and a short output the encoder does about twice as many pairs, because it looks both ways. What you gain is a better understanding of the input, and the freedom to give the two halves different sizes.
# wrong
> Decoder-only models are simply better.

They are simpler, easy to scale and ideal for conversation. For a fixed job with a separate input, such as speech or translation, an encoder-decoder of the same size can be both better and cheaper.
