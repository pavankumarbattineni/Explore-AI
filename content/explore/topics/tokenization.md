# plain
Type "unbelievable" into [ChatGPT](tool:chatgpt) and the model never sees that word. It sees a short list of numbers, perhaps one for "un", one for "believ" and one for "able". These pieces are called **tokens**, and they are the only thing a language model reads or writes.

Why not letters? Text would become very long, and each letter says little alone. Why not whole words? There are too many, and new ones appear every day. Tokens sit in between: common words get a piece of their own, and rare words are built from smaller ones.

Think of a box of building bricks. The most used shapes come ready-made. Anything unusual you assemble.

This explains several odd habits. A model can write an essay and still miscount the letters in a word, because it was handed "straw" and "berry", not ten letters. It explains your bill too: you pay per token, and some languages need more tokens than others to say the same thing.
# how
A tokenizer is built once, before training, and never changes afterwards. The usual method is **byte-pair encoding** (BPE):

1. Start with a vocabulary of single bytes or characters.
2. Count every pair of neighbouring pieces in a large sample of text.
3. Join the most frequent pair into one new piece.
4. Repeat until the vocabulary is full, often 50,000 to 250,000 pieces.

To tokenize new text, apply the same merges in the order they were learned. Because the base is bytes, nothing is ever "unknown". Before this, most tokenizers cut the text at spaces, digits and punctuation with a fixed rule, so that no piece runs across a word boundary.

```lab
tokenizer
```

### Other methods
**WordPiece**, used by [BERT](model:bert), picks the merge that raises the likelihood of the training text most. **Unigram** starts with far too many pieces and removes the least useful. [SentencePiece](tool:sentencepiece) treats the space as an ordinary character, so it also works for languages that do not separate words.

| Method | Pieces | Good for |
|---|---|---|
| **Words** | Whole words | Simple, but unknown words are lost |
| **Characters** | Single letters | Nothing is unknown, but texts get very long |
| **BPE** | Frequent pairs | Most language models |
| **WordPiece** | Pairs that raise the likelihood | BERT and relatives |
| **Unigram** | The most likely split of all | Many multilingual models |
| **SuperBPE** | Also pieces that span several words, such as "by the way"[^2503.13423] | Fewer tokens for the same text |
| **Bytes, without a tokenizer** | Raw bytes | Research, robust against typing errors |

**Special tokens** mark the beginning, the end and who's speaking. They must never be accepted from user text. **Chat templates** put them in the right place, and each model has its own. **BPE dropout** varies the split at random in training, which makes a model sturdier. **Extending a vocabulary** helps a new language, but the new rows have to be trained, see [continued pretraining](topic:continued-pretraining).

### What follows from it
- **Cost is uneven.** A tokenizer trained mostly on English cuts other scripts into more pieces, so the same sentence costs more and fills the context sooner.
- **Numbers are awkward.** "12345" may be split in a way that has nothing to do with place value. Several models therefore split digits singly or in threes.
- **The tokenizer belongs to the model.** Counting tokens for one model with another's tokenizer gives the wrong answer. [tiktoken](tool:tiktoken) and [Hugging Face Tokenizers](tool:tokenizers) load the right one.

Researchers also try to remove the step. The Byte Latent Transformer reads raw bytes and groups them by how predictable they are[^2412.09871]. H-Net learns where to cut while it trains, together with the rest of the model[^2507.07955]. By its authors' own account it beats a comparable model with BPE tokens and copes much better with typing errors. The large models you can use today still have a tokenizer.
# maths
Let the corpus be a sequence of symbols and $f(a,b)$ the number of times $a$ is directly followed by $b$. One step of BPE picks

$$
(a^*,b^*)=\arg\max_{(a,b)} f(a,b)
$$

and replaces each occurrence of $a^*b^*$ with a new symbol.

**By hand.** Take "low low lower". The pairs $(l,o)$ and $(o,w)$ both appear 3 times, and $(w,e)$ and $(e,r)$ once. Merge $l,o$ first. Now $(lo,w)$ appears 3 times, so merge again. The text is $\text{low},\ \text{low},\ \text{low}\,e\,r$: from 11 letters to 5 pieces in two merges.

**Unigram** gives each piece $x$ a probability and chooses the split of a word with the highest product:

$$
x^*=\arg\max_{x\in S(w)}\ \sum_i \log p(x_i)
$$

where $S(w)$ is the set of possible splits of the word $w$. Sampling from the likely splits instead of always taking the best one makes training more robust. This is called subword regularization[^1804.10959].
# wrong
> The model can't count the r's in "strawberry" because it isn't clever enough.

It is shown pieces, not letters. Spell the word out with spaces and each letter becomes a token, and the task gets much easier.
