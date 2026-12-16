# plain
Cover one word in a sentence and guess it. "The ▢ barked at the postman." You use what stands before it and what stands after it.

A network that does this billions of times becomes very good at *understanding* text. It isn't built to write. It reads the whole text at once and gives back a careful description in numbers: what each word means here, what the sentence is about.

The best known is **BERT**, from 2018. Within a year, search engines were using it to work out what people were asking.

Chatbots get the attention now, but readers like BERT do an enormous amount of quiet work. They sort mail, rank search results, find names in contracts and block abuse. They are small, fast and cheap, and for many jobs reading is all you need.
# how
**[BERT](model:bert)** hides 15% of the tokens and predicts them from both sides[^1810.04805]. Of those 15%, most become a blank, some are swapped for a random word and some are left alone, so that the model must stay alert. Then you add a small layer for your task and fine-tune.

| Task | What you add |
|---|---|
| Classify a text | One layer on the first token |
| Find names | One layer on every token |
| Find an answer in a passage | Predict where it starts and ends |
| Compare two texts | Feed both, joined by a separator ([reranking](topic:reranking)) |
| Search | Turn each text into one vector ([embedding models](topic:embedding-models)) |

### Each successor tested one idea
| Model | Idea | Lesson |
|---|---|---|
| [RoBERTa](model:roberta) | Same network, longer training, more data[^1907.11692] | BERT was undertrained |
| [ALBERT](model:albert) | All layers share weights[^1909.11942] | Small to store, no faster to run |
| [XLNet](model:xlnet) | Predict in a random order[^1906.08237] | No blanks needed |
| [ELECTRA](model:electra) | Spot which words were swapped[^2003.10555] | Learns from *every* token, so needs less computing |
| [DistilBERT](model:distilbert) | [Distilled](topic:distillation) to half the layers[^1910.01108] | Keeps most of the quality |
| DeBERTa | Content and position kept apart[^2006.03654] | Long the best of its size |
| ModernBERT | 8,192 tokens, rotary positions, fast attention[^2412.13663] | Old idea, modern parts |
| mmBERT | The same for over 1,800 languages, the rare ones added only at the end[^2509.06888] | A little rare text goes a long way if it comes last |

### Encoder or large language model?
Choose an encoder when the answer is a label, a score or a span, when volumes are large, or when every millisecond counts. A fine-tuned encoder with a few hundred million weights handles thousands of texts a second on one GPU. Choose a [generative model](topic:gpt-lineage) when you need new text, or have no examples to train on.

The *Ettin* study trained both kinds in the same sizes on the same text. Encoders won at classifying and searching, decoders at writing. An encoder with 400 million parameters beat a decoder with 1 billion at judging whether one sentence follows from another[^2507.11412].

The two also work together: let a large model label a few thousand texts, then train an encoder on them to do the daily work.

### Practical notes
- Classic models read at most 512 tokens. Split long texts or use a newer one.
- They come in multilingual versions such as [XLM-R](topic:multilingual-models) and mmBERT.
- [Transformers](tool:transformers) has nearly all of them ready to fine-tune.
# maths
**The exercise.** For the set $M$ of hidden positions:

$$
L=-\frac1{|M|}\sum_{i\in M}\log P(x_i|\tilde x)
$$

where $\tilde x$ is the text with the blanks.

**The 80/10/10 rule.** A hidden token becomes the blank symbol with probability 0.8, a random token with 0.1, and stays as it is with 0.1. So $0.15\cdot0.8=12\%$ of all tokens are blanks, $1.5\%$ are wrong and $1.5\%$ look normal but are still tested.

**Why ELECTRA is thriftier.** BERT learns from 15% of the positions. ELECTRA asks at every position "original or swapped?":

$$
L_D=-\sum_{t=1}^{T}\Big[y_t\log D_t+(1-y_t)\log(1-D_t)\Big]
$$

That is 100% of the positions, nearly seven times the signal from each sentence read.

**What both directions cost.** An encoder has no mask, so every token sees every other. If you add a token, all the vectors change and must be computed again. A [decoder](topic:transformer) can keep its earlier work in a [cache](topic:kv-cache), which is why encoders are bad at writing: each new word would mean reading everything afresh.
# wrong
> Nobody uses BERT any more.

You probably used one of its descendants today. Search, spam filters, moderation and the [retrieval](topic:retrieval) step behind many chatbots run on encoders.
