# plain
A boss dictates slowly because they consider every word. Their assistant knows their style and writes ahead: "Dear Sir or Madam, thank you for your…" The boss glances over it, nods at the first seven words and corrects the eighth. Then it goes on.

That's quicker, because checking is quicker than composing.

**Speculative decoding** does exactly this. A small, fast model guesses the next few words. The large one checks them all in *one* go, which takes it hardly longer than writing a single word. What fits is kept. At the first mistake the large one puts in its own word.

The remarkable thing: the result isn't "almost as good". It's mathematically the same as if the large model had written alone. You gain time and give up nothing.
# how
```lab
speculative
```

```steps
Guess: The small model writes, say, 4 tokens.
Check: The large model scores all 4 positions in one pass.
Accept: Go from left to right and keep tokens as long as they pass the test.
Correct: At the first rejection, draw one token from the corrected distribution.
Again: If everything was accepted, there's one more token for free.
```

It works because [writing is limited by fetching the weights](topic:inference). One fetch serves five positions as well as one.

### Where do the guesses come from?
| Source | Idea |
|---|---|
| **A small model** | From the same family[^2211.17192][^2302.01318] |
| **Extra heads** | Medusa predicts several positions from the large model itself[^2401.10774] |
| **A tiny layer on inner values** | EAGLE reads the large model's inner values and guesses from them[^2401.15077]. EAGLE-3 reads several layers and predicts words directly[^2503.01840]. [Kimi K3](model:kimi-k3) uses this design |
| **Trained along** | Multi-token prediction during [pretraining](topic:pretraining)[^2404.19737] |
| **Look it up** | Copy from the prompt. Ideal for corrections and program code |
| **[Diffusion](topic:diffusion-language-models)** | Guess a whole block at once, as in DFlash. Its authors report up to six times the speed[^2602.06036] |
| **A tree** | Check several continuations at the same time |

### When it's worth it
| Good | Less good |
|---|---|
| Few users, short waiting time matters | Server is already full |
| Predictable text: code, forms, quotations | Very creative text at a high temperature |
| Small model fits the large one well | Different tokenizer or style |

### In practice
Begin with 3 to 5 tokens. Measure the share accepted, because it varies with the kind of text. Good systems adapt the length while running. [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) drafts five tokens at once and estimates how likely each is to be accepted. It then decides by the current load how many are worth checking[^2609.19969]. So the technique need not be switched off when the server is busy. [vLLM](tool:vllm) and [SGLang](tool:sglang) have the technique built in, and [NVIDIA ModelOpt](tool:nvidia-modelopt) trains the extra heads.
# maths
**The rule.** Let the small model propose $x$ with probability $q(x)$ and let the large one have $p(x)$. Accept with

$$
\min\Big(1,\frac{p(x)}{q(x)}\Big)
$$

On rejection, draw from $\dfrac{\max(0,\,p(x)-q(x))}{\sum_{x'}\max(0,\,p(x')-q(x'))}$.

**Why the result is exact.** $x$ comes about by acceptance with probability $q(x)\min(1,p(x)/q(x))=\min(q(x),p(x))$. Rejection occurs with total probability $1-\sum\min(p,q)$, which is the same as $\sum\max(0,p-q)$. So it cancels against the denominator:

$$
\min(q,p)+\max(0,\,p-q)=p(x)\quad\checkmark
$$

**Example** with two words: $p=(0.5,\,0.5)$, $q=(0.8,\,0.2)$. Accepted: $0.5$ and $0.2$. Rejected: $0.3$, and then always the second word. Total: $0.5$ and $0.5$, exactly $p$.

**How many tokens per round?** With acceptance $a$ per token and $k$ guesses:

$$
1+a+a^2+\dots+a^k=\frac{1-a^{k+1}}{1-a}
$$

For $a=0.8$ and $k=4$ that is $3.36$.

**And the gain in time?** If a guess costs the share $c$ of a large step:

$$
\frac{3.36}{1+kc}=\frac{3.36}{1+4\cdot0.1}=2.4
$$

With $a=0.4$ only $1.65/1.4=1.18$ remains. Poor guesses aren't worth the effort.
# wrong
> It lowers the quality.

Done by this rule, the distribution of the results is exactly that of the large model. Some systems accept more loosely to gain more speed, and only then does it change.
