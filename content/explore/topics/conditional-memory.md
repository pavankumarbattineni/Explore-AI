# plain
You don't *work out* your aunt's phone number. You look it up.

Language models can't do that. Every fact, even a fixed one, is worked out anew by sending a word through dozens of layers. That is like deriving the multiplication table from scratch each time you go shopping. It works, and it wastes thinking power.

So researchers are building something like a reference shelf into the network. For a common phrase, the model fetches a ready-made entry and has its layers free for the harder part. Another approach adds a small notebook that keeps learning while the model reads and writes down whatever surprised it.

Neither is the same as searching documents. What is stored isn't text. It is learned numbers that only the model itself understands. The idea is young, and a few large models already use it.
# how
### Two directions
| | **Lookup tables (Engram)** | **Learning while reading (Titans)** |
|---|---|---|
| Stores | Vectors for short runs of tokens[^2601.07372] | What was surprising in *this* text[^2501.00663] |
| Filled | During training | While in use |
| Found by | A hash of the last few tokens: no search | A small network |
| Good for | Fixed names, phrases, facts | Very long documents |
| Used in | [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash), in a similar form [Qwen4](model:qwen4-35b) | Research |

### How a lookup works
```steps
Take: The last two or three tokens, for example "Alexander the Great".
Hash: Calculate their place in a very large table.
Fetch: Read the stored vector from ordinary memory.
Gate: Let the model decide how much of it to use here.
Add: Mix it into the running description and go on.
```

The table can live in cheap main memory, because only a few entries are read for each word. The authors describe it as a third way to grow a model, beside [more layers and more experts](topic:mixture-of-experts): *conditional memory* next to *conditional computation*.

### The wider family
- **N-gram embeddings**, as in [Qwen4](model:qwen4-35b): vectors for groups of two and three tokens, read in an early layer. The 35-billion model has [20 billion](https://huggingface.co/Qwen/Qwen4-35B-A3B) such numbers in addition.
- **Product-key memory** (2019): a huge table addressed by two small keys.
- **kNN-LM and RETRO:** look up similar passages from the training text while writing.
- **Memory tokens:** a few trained extra vectors that are always present.
- **Test-time training:** the state is a small network that takes learning steps as it reads.

### Compared with its neighbours
| | Where | Readable? | Can be updated |
|---|---|---|---|
| [RAG](topic:rag) | Outside, text | Yes | Yes, at once |
| [Agent memory](topic:agent-memory) | Outside, notes | Yes | Yes |
| Conditional memory | Inside, vectors | No | Only by training |

### Still open
There are few independent tests. The authors of Engram found better results than with a mixture of experts of the same size and the same work, not only for facts but also for reasoning. That is their own comparison. Hash collisions put two phrases in the same slot. And a model that changes while in use is harder to test: the thing you checked yesterday isn't quite the thing running today.
# maths
**Lookup.** With the last $n$ tokens as key, a hash $H$ and a table $T$ of $M$ rows:

$$
m_t=T\big[H(x_{t-n+1},\dots,x_t)\bmod M\big],\qquad h_t'=h_t+g(h_t)\odot W\,m_t
$$

The gate $g$ lies between 0 and 1. The cost per token doesn't depend on $M$.

**Size against work.** A table with 100 million rows of 256 numbers at 8 bits takes

$$
10^8\cdot256\cdot1\ \text{byte}=25.6\ \text{GB}
$$

Yet only 256 bytes are read per lookup. At 1,000 tokens per second that is $0.26$ MB per second, which is nothing even for slow memory. A feed-forward layer, by contrast, reads all its weights each time.

**A real one.** DeepSeek-V4.1-Flash has two such modules[^2609.19969]. Each looks up groups of 2, 3 and 4 tokens, with 8 tables per group size, about 16 million rows per table and 256 numbers per row:

$$
2\cdot3\cdot8\cdot16\times10^6\cdot256\approx197\text{ billion numbers}
$$

At 8 bits that is 197 GB, beside a network of 552 billion. Per token it reads only $2\cdot3\cdot8\cdot256=12{,}288$ bytes.

**Collisions.** With $K$ different phrases in $M$ slots, the chance that a phrase shares its slot is about

$$
1-e^{-K/M}
$$

For $K=M$ that is 63%, for $K=M/10$ 9.5%. Using two independent tables and comparing lowers it to the square: $0.095^2=0.9\%$. This is why DeepSeek uses eight tables with slightly different sizes.

**Writing down surprises.** Titans measures surprise by the gradient of a memory loss $\ell$ and adds momentum and forgetting:

$$
S_t=\eta\,S_{t-1}-\theta\,\nabla\ell(M_{t-1};x_t),\qquad M_t=(1-\alpha)\,M_{t-1}+S_t
$$

What was predictable has a small gradient and leaves hardly a trace.
# wrong
> This is just RAG inside the model.

RAG fetches readable text from outside, which you can check, correct and quote. These memories are learned numbers. You can't read them, and you can't simply enter a new fact.
