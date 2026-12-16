# plain
A doctor can ask how you feel, or take a scan. Asking is easy, but you may be mistaken or keep quiet about something. The scan looks for itself.

With AI we mostly ask. We put questions to a model and judge the answers. **Interpretability** is the scan. It opens the network and tries to find out what the millions of numbers mean.

It is like studying an alien machine that works perfectly and came without a manual. We can see every gear. What we lack is the plan. Yet some parts have already been understood. There are directions in the network that stand for "the Golden Gate Bridge", for "this code contains a mistake" or for flattery. Turn one up, and the model can talk of nothing else.

Why bother? Because one day we will want to know whether a model really believes what it says.
# how
### The central ideas
- **Features are directions.** A concept is usually not one unit but a direction in the space of activations.
- **Superposition.** There are more concepts than units, so they share space and overlap[^2209.10652].
- **Circuits.** Features combine into small algorithms that can be traced step by step[^elhage2021-circuits].

### The techniques
| Technique | What it does |
|---|---|
| **Probing** | Train a small classifier on inner values: is the information there? |
| **Logit lens** | Read the prediction halfway through the layers |
| **Sparse autoencoder** | Untangle activations into readable features[^2309.08600] |
| **Transcoder, attribution graph** | Draw which features lead to which |
| **Activation patching** | Swap a piece between two runs: does the answer change? |
| **Ablation** | Switch a part off |
| **Natural language autoencoder** | Train a copy of the model to put its inner values into words, and a second copy to rebuild the values from those words (Anthropic, 2026) |
| **[Steering](topic:model-editing-steering)** | Turn a direction up or down |
| **Attention maps** | See where the model looks. A hint, not an explanation |

Correlation isn't enough. To claim that a part *does* something, change it and watch the effect.

### What has been found
- **Induction heads** look for an earlier occurrence of a word and copy what came next. They appear together with the ability to [learn from examples](topic:in-context-learning)[^2209.11895].
- A circuit of about 26 heads that decides who receives something in "Mary and John… John gave a drink to ▢"[^2211.00593].
- Models planning a rhyme ahead, and doing sums [along two paths at once](https://www.anthropic.com/research/tracing-thoughts-language-model).
- Features for deception, uncertainty and unsafe code.
- Suspicions that a model keeps to itself. With [natural language autoencoders](https://www.anthropic.com/research/natural-language-autoencoders), Anthropic saw signs that its models more often suspect a test than they say. The explanations can be invented, as the company stresses, so each needs a second check.

### Try it
[Neuronpedia](tool:neuronpedia) lets you browse features in the browser. [TransformerLens](tool:transformerlens) and [nnsight](tool:nnsight) give access to all inner values, and [SAELens](tool:saelens) trains sparse autoencoders.

### Limits
Labels for features are given by people or other models and can be wrong. Much of the activity stays unexplained. Methods that work on small models get expensive on large ones. And different runs of the same method may find different features.

Sparse autoencoders, the best-known tool, are disputed. In one test of 2026, versions with partly random parts did almost as well as fully trained ones on the usual measures[^2602.14111]. A survey of 138 studies asks for better comparisons with simple methods[^2610.20139]. A [review](https://aigi.ox.ac.uk/wp-content/uploads/2026/11/Understanding-AI-from-the-Inside.pdf) led from Oxford in November 2026 asks whether understanding makes models safer. It sees these methods as an addition to testing a model's behaviour.
# maths
**Why so much fits into so little.** In $d$ dimensions only $d$ directions are exactly at right angles. But if you allow a small overlap $\varepsilon$, the number grows exponentially, roughly like

$$
e^{\varepsilon^2d/4}
$$

For $d=4096$ and $\varepsilon=0.1$ that is $e^{10.24}\approx28{,}000$. As long as only a few are active at once, the disturbance stays small.

**Sparse autoencoder.** Rebuild an activation $x$ from few active features:

$$
f=\text{ReLU}(W_ex+b),\qquad \hat x=W_df,\qquad L=\lVert x-\hat x\rVert^2+\lambda\lVert f\rVert_1
$$

$f$ is much longer than $x$, often 8 to 64 times. The second term keeps most entries at zero. The columns of $W_d$ are the directions you are looking for. A drawback of the L1 term is that it also shrinks the features that should be active. **Top-k** versions avoid that by keeping exactly the $k$ largest.

**The logit lens.** With the activation $h_l$ after layer $l$ and the output matrix $W_U$:

$$
p_l=\text{softmax}\big(W_U\,\text{LN}(h_l)\big)
$$

It works because every layer adds to the same [running sum](topic:residual-connections).

**Measuring cause.** Let run A answer correctly and run B, with one name changed, differently. Patch one activation from A into B. With the difference in scores $\Delta$,

$$
\text{effect}=\frac{\Delta_{\text{patched}}-\Delta_B}{\Delta_A-\Delta_B}
$$

$1$ means that this part alone restores the answer, $0$ that it plays no role.
# wrong
> Nobody has any idea how these models work.

We know the mechanism exactly: every multiplication. We also understand parts of what the network has learned to do with it. Most of that second part is still unmapped, and that is a different statement from "no idea".
