# plain
A base language model is trained on one task: here is some text, what comes next?

Cover the rest of this line and guess: "She opened the umbrella because it was …". You probably thought of "raining". To get there you used grammar, some knowledge of weather and an idea of why people do things. A model that wants to guess well over trillions of examples has to pick up the same kinds of knowledge, because they help it guess.

It does not choose one word. It gives every token in its vocabulary a probability: "raining" 81%, "sunny" 4%, "Tuesday" almost nothing. The training signal is simple. The higher the probability it gave to the word that really came next, the smaller the penalty.

To write, the model predicts one token, adds it to the text and predicts again. An answer of 500 tokens is 500 such steps, one after another.
# how
The last block produces one vector per position. It is compared with each token's output vector, which gives a score, or **logit**. Softmax turns the scores into probabilities, and the **cross-entropy** loss is the negative logarithm of the probability given to the true token.

```figure
loss
```

### All positions at once
During training the true text is known, so the model predicts the second token from the first, the third from the first two, and so on, all in one pass. This is called **teacher forcing**. A page of 1,000 tokens gives 1,000 lessons. Writing is slower, because each token must exist before the next can be predicted.

### What the number means
**Perplexity** is the loss turned into a more intuitive form: a perplexity of 10 means the model is as unsure as if it chose among 10 equally likely tokens. It may only be compared between models that share a tokenizer and a test text.

### The alternatives
| Exercise | What's predicted | Used in |
|---|---|---|
| **Next token** | The next piece, from everything before it | Nearly all chat models |
| **Masked** | Hidden pieces in the middle | [Encoders](topic:encoder-models) |
| **Repairing a text** (span corruption) | Missing passages | [T5 and relatives](topic:encoder-decoder-models) |
| **Fill in the middle** | The gap between beginning and end | [Coding models](topic:code-generation) |
| **Several tokens at once** | The next two to four | [DeepSeek-V3](model:deepseek-v3), [Nemotron 3](model:nemotron-3-ultra) and others, also for [faster writing](topic:speculative-decoding) |
| **Removing noise** | The whole text, from coarse to fine | [Diffusion language models](topic:diffusion-language-models) |

**Label smoothing** asks for 90% certainty in place of 100%, which prevents overconfidence. **Loss masking** leaves out tokens that the model shouldn't learn, such as the question in [fine-tuning](topic:supervised-fine-tuning).

### From predictor to assistant
A model trained only this way continues text; it does not answer. Asked a question, it may write three more questions, because lists of questions exist on the web. The rest of the [training pipeline](topic:training-pipeline) turns the predictor into something like [ChatGPT](tool:chatgpt) or [Claude](tool:claude-app).

### The limit to remember
The target is *likely* text. Likely and true overlap a great deal, but not always, and this is one source of confident mistakes. Tests that reward a guess more than an honest "I don't know" are another[^2509.04664]. See [hallucination](topic:hallucination).
# maths
The chain rule of probability splits a text into next-token predictions, with no approximation:

$$
P(x_1,\dots,x_n)=\prod_{t=1}^{n}P(x_t\mid x_{<t})
$$

Taking the negative logarithm and averaging gives the loss:

$$
L=-\frac1n\sum_{t=1}^{n}\log P_\theta(x_t\mid x_{<t})
$$

So lowering the loss is the same as raising the probability of the training text. Perplexity is $e^L$.

**The gradient.** With logits $z$, probabilities $p=\text{softmax}(z)$ and true token $y$,

$$
L=-z_y+\log\sum_j e^{z_j}
\qquad\Rightarrow\qquad
\frac{\partial L}{\partial z_i}=p_i-\mathbf{1}[i=y]
$$

**By hand.** For $z=(2,1,0)$, $p=(0.665,\,0.245,\,0.090)$. If the second token is right, the loss is $-\ln0.245=1.408$ and the gradient is $(0.665,\,-0.755,\,0.090)$. Training pushes the first score down and the second up, each in proportion to the error.

**A useful reference point.** A model that knows nothing gives each of $V$ tokens probability $1/V$, so its loss is $\ln V$. For $V=50{,}257$ that is 10.82. If a fresh training run does not start near this value, something is wrong.
# wrong
> It's only autocomplete.

The *task* is autocomplete. What has to be learned to do it well, across code, proofs and conversations, is much more than word habits.
