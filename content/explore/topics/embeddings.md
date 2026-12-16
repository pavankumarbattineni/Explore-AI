# plain
After tokenization, a sentence is a list of numbers such as 791, 10747, 11299. Those numbers are labels, like coat-check tickets. Ticket 791 is not "bigger" than ticket 12, and it tells you nothing about the coat.

So the model's first step is to hand in the ticket and receive the coat: a long list of numbers that describes the token. This list is called an **embedding**. A large model may use several thousand numbers per token.

Nobody writes these lists by hand. They begin as random noise and shift a little each time the model makes a mistake. Tokens used in similar ways are pushed in similar directions, and after enough text "cup" and "mug" end up close together while "cup" and "Tuesday" do not.

You can picture a map where distance means difference in use. A real map has two directions; this one has thousands, which leaves room for many kinds of likeness at once.
# how
The embedding table is a matrix with one row per token in the vocabulary. Looking up a token means copying its row. There is no calculation at this point, which makes it the cheapest layer in the model.

```figure
embedding
```

### From lookup to meaning in context
The row for "bank" is the same in "river bank" and "bank loan". This is a **static** embedding. The layers that follow mix in information from the neighbours, through [attention](topic:attention), until the vector at that position stands for this particular bank. Those later vectors are called **contextual**.

### Kinds of embedding
| Kind | One vector for | More |
|---|---|---|
| **Token** | A piece of a word | This page |
| **Static word** | A word, whatever the context: word2vec, GloVe, fastText | [Word embeddings](topic:word-embeddings) |
| **Contextual** | A word in this sentence | [Contextual embeddings](topic:contextual-embeddings) |
| **Position** | A place in the text | [Positional encoding](topic:positional-encoding) |
| **Sentence or document** | A whole passage, for search | [Embedding models](topic:embedding-models) |
| **Picture, sound, several media** | Content in a common space | [Vision and language](topic:vision-language-models) |
| **User or product** | What somebody likes | [Recommender systems](topic:recommender-systems) |

### Making them smaller
**Matryoshka** training puts the most important information first, so that you can simply cut a vector off. **Quantization** stores each number in 8 bits or 1. **Factorisation** splits the big table into two thin ones. All three trade a little quality for much less memory.

### More than one table
Some recent models look things up more than once. The small [Gemma 4](model:gemma-4) models give every layer a short extra vector for each token[^2607.02770]. The tables are large, but they can stay in slower memory, which suits phones. [Qwen4](model:qwen4-35b) and [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) also keep vectors for groups of two to four tokens. See [conditional memory](topic:conditional-memory).

### The other end of the model
At the end, the model compares its final vector with every token's vector to score the next token. Some models use the same table for both jobs. This is **weight tying**, and it saves hundreds of millions of weights.

### Two meanings of one word
Developers also say "embeddings" for vectors of whole sentences or documents, made by a separate model and used for search. [OpenAI](tool:openai-embeddings), [Cohere](tool:cohere-platform), [Voyage AI](tool:voyage) and [Sentence Transformers](tool:sentence-transformers) offer such models, and databases such as [Qdrant](tool:qdrant) or [pgvector](tool:pgvector) store the results. The idea is related, but the object is different.
# maths
With vocabulary size $V$ and width $d$, the table is $E\in\mathbb{R}^{V\times d}$. Looking up token $t$ equals multiplying by a one-hot vector:

$$
x_t = \mathbf{1}_t^\top E = E_{t,:}
$$

**Size.** For $V=128{,}000$ and $d=4096$ the table holds $128{,}000\times4096=524{,}288{,}000$ weights, about 1 GB at 16 bits.

**Why only used rows change.** The gradient of the loss with respect to row $i$ is the sum of the gradients at the positions where token $i$ occurs:

$$
\frac{\partial L}{\partial E_{i,:}}=\sum_{n:\,t_n=i}\frac{\partial L}{\partial x_n}
$$

A token that never occurs receives nothing through the input side, and keeps its random start. With tied weights it still receives a gradient from the output side, because its score is part of the softmax.

**Closeness** is usually measured by the angle:

$$
\cos(u,v)=\frac{u\cdot v}{\lVert u\rVert\,\lVert v\rVert}
$$

Vectors $(1,2)$ and $(2,4)$ have cosine 1: same direction, different length.
# wrong
> Each number in an embedding stands for one property, such as "is an animal".

Single numbers rarely mean anything by themselves. Properties tend to correspond to *directions* that run through many numbers at once.
