# plain
After "fish and", what comes next? Almost certainly "chips". You know because you have heard it so often.

Take a huge pile of text and count what follows what. After "fish and" came "chips" 900 times, "seafood" 60 times and "cheese" twice. Now you can guess the next word, and you can write, by guessing again and again. That is a **language model**, and for half a century it was made by counting.

It has an obvious weakness. If nobody ever wrote "fish and aubergines" in your pile, the count is zero, and the machine believes it impossible. It also looks back only a few words, so it loses the thread at once.

Yet the question it asks, "what comes next?", is exactly the one that today's largest models are trained on.
# how
An **n-gram** model looks at the last $n-1$ words and nothing else. A trigram model, with $n=3$, sees two words back.

### The trouble with zeros
Most possible word sequences never occur, however much text you collect. **Smoothing** takes a little probability from what was seen and gives it to what wasn't.

| Technique | Idea |
|---|---|
| **Add-one (Laplace)** | Pretend everything was seen once more. Too generous |
| **Back-off** | No trigram? Use the bigram, then the single word |
| **Interpolation** | Always mix all three with weights |
| **Good-Turing** | Use how many things were seen *once* to judge the unseen |
| **Kneser-Ney** | Ask in how many *different* contexts a word appears. The best of the counting methods |

Kneser-Ney's insight: "Francisco" is frequent, but follows almost only "San". In a new place it is unlikely.

### Measuring a language model
**Perplexity** says how many equally likely options the model is hesitating between, on average. Lower is better. It is only comparable between models with the same vocabulary and the same test text.

### From counting to learning
- **1913.** Andrei Markov counted by hand which letters follow which in 20,000 letters of Pushkin's *Eugene Onegin*. The chains are named after him.
- **1948.** Claude Shannon described text as a chain of probabilities and generated English-looking sentences from letter and word statistics[^10.1002/j.1538-7305.1948.tb01338.x].
- **1980s to 2000s.** N-grams powered speech recognition, spelling correction and translation.
- **2003.** A neural model learned a vector for each word together with the prediction[^bengio2003-nplm]. Similar words could now share evidence: having seen "the cat sat", it finds "the dog sat" plausible. See [NPLM](model:nplm).

### Still in use
Small n-gram models live on in keyboards, in speech systems as a helper, and in data cleaning, where a page with strangely high perplexity is probably rubbish. Counting has also grown up: the *infini-gram* engine looks up sequences of any length in 5 trillion tokens within milliseconds[^2401.17377]. That makes it possible to check whether a model's sentence stood word for word in its [training text](topic:fully-open-models). Some [inference engines](topic:speculative-decoding) use them to guess ahead for free.
# maths
**The chain rule of probability** is exact:

$$
P(w_1,\dots,w_T)=\prod_{t=1}^{T}P(w_t|w_1,\dots,w_{t-1})
$$

The n-gram model then simplifies: forget all but the last words. For a trigram,

$$
P(w_t|w_{t-2},w_{t-1})=\frac{\text{count}(w_{t-2},w_{t-1},w_t)}{\text{count}(w_{t-2},w_{t-1})}
$$

This is also the maximum likelihood estimate.

**Example.** "fish and" occurs 1,000 times, "fish and chips" 900 times: $P=0.9$. With add-one smoothing and a vocabulary of 10,000 words it becomes $901/11{,}000=0.08$. Adding one to everything has ruined a good estimate, which is why better methods were needed.

**Perplexity** over $N$ words:

$$
PP=\exp\Big(-\frac1N\sum_{t}\ln P(w_t|\text{context})\Big)
$$

If the model gives every word probability $\frac1{100}$, the perplexity is exactly 100.

**Why bigger $n$ doesn't save it.** With a vocabulary of $V=50{,}000$ there are $V^3=1.25\times10^{14}$ possible trigrams. Going one word further multiplies that by 50,000. Counting can't reach the context lengths that meaning needs.
# wrong
> Language models are a recent invention.

The goal hasn't changed since Shannon: predict what comes next. What changed is the way to estimate it, from a table of counts to a network that can compare situations it has never seen.
