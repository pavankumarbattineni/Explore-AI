# plain
A child who grows up with three languages doesn't learn the world three times. What she understands in one, she can say in the others.

Large models do something similar. Nobody teaches them Portuguese and English as separate subjects. They read both, and inside the network the two begin to share ideas. A skill learned mostly from English text then turns up in Portuguese as well.

But the reading list is very uneven. A large part of the internet is English. For thousands of languages there is hardly anything. So the same model may be eloquent in Spanish, passable in Swahili and useless in Quechua.

There is a hidden cost as well. Many models chop text into pieces that were chosen with English in mind. The same sentence in Burmese or Amharic breaks into several times as many pieces, so it is slower and dearer.
# how
### How one model learns many languages
- **Shared vocabulary.** One [tokenizer](topic:tokenization) for all, trained on a balanced mix.
- **Balanced sampling.** Rare languages are shown more often than their share of the text.
- **Transfer.** Common structure inside the model carries skills across. XLM-R showed this for 100 languages without any translated pairs[^1911.02116].

### Techniques for languages with little text
| Technique | Idea |
|---|---|
| **[Continued pretraining](topic:continued-pretraining)** | Take a strong model and let it read the language |
| **Extending the vocabulary** | Add pieces that fit the script |
| **Back-translation** | Translate real text into English by machine and learn the way back |
| **Mining** | Find sentence pairs that mean the same in web text |
| **Community data** | Speakers write and check instructions, as in Aya[^2402.07827] |
| **Adapters** | A small added part per language |
| **Translate, work, translate back** | Let the model work in English inside. Simple, but loses nuance |

**NLLB** translates between about 200 languages and showed how much careful data matters for the rare ones[^2207.04672]. **BLOOM** was planned for 46 languages from the beginning[^2211.05100].

### How far it reaches today
- **Translation:** Meta's *Omnilingual MT* (2026) covers more than 1,600 languages. Its models with 1 to 8 billion parameters match or beat a general model with 70 billion[^2603.16309].
- **Reading:** mmBERT learned from over 1,800 languages and added most of them only in the last phase of training[^2509.06888].
- **Writing** is the hard part. The same translation study found that general models often *understand* a rare language but can't write it faithfully.
- **Open models** made for many languages include [Aya](model:aya-expanse-32b), [Apertus](model:apertus-v1.5-70b) and [Prelude 9B](model:openeurollm-prelude-9b).

### The cost of a sentence
```bars
title: Typical tokens for the same sentence, relative to English (older tokenizers)
English: 1
Spanish: 1.5
Hindi: 4
Burmese: 10
```

A study of 2023 found differences of up to 15 times for the same text[^2305.15425]. Recent tokenizers have narrowed this gap a lot. The exact numbers depend on the model, so measure yours. It matters three times over: in price, in speed and in how much fits into the [context](topic:context-engineering).

### Testing honestly
1. Don't rely on tests translated from English. They ask about English-speaking life, in stiff sentences.
2. Use tests written locally, and native speakers.
3. Check safety too. A request that is refused in English may be answered in another language.
4. Watch for mixing: an answer that begins in one language and slips into another.
5. Test dialects, and people's habit of mixing two languages in one sentence.
# maths
**Balancing the mix.** If language $i$ has $n_i$ tokens, sample it with probability

$$
p_i=\frac{n_i^{\alpha}}{\sum_jn_j^{\alpha}}
$$

$\alpha=1$ follows the raw amounts, $\alpha=0$ treats all alike. With $\alpha=0.3$ and one language 1,000 times larger than another, it is sampled only $1000^{0.3}=7.9$ times as often. Going too low has a price: the small language is repeated until the model learns it by heart.

**What an uneven tokenizer costs.** If a language needs $r$ times as many tokens, then for the same content

- the price rises by $r$,
- the writing time rises by $r$,
- the useful context shrinks to $W/r$.

With $r=4$, a window of 200,000 tokens holds as much as 50,000 tokens of English.

**Measuring translation.** chrF compares groups of characters in place of words, so a wrong ending costs a little and not everything:

$$
\text{chrF}_\beta=(1+\beta^2)\frac{P\cdot R}{\beta^2P+R}
$$

That suits languages with many word forms, such as Finnish or Turkish, where the older BLEU is unfair. Learned metrics like COMET agree better still with people, for the languages on which they were trained.
# wrong
> The model speaks 100 languages, so it will work in all of them.

"Supports" may mean anything from fluent to barely usable. Test in the languages your users really speak, with people who grew up speaking them.
