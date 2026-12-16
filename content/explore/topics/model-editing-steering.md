# plain
A radio has a knob for volume and one for the station. Nobody takes it apart to change the programme.

With language models it was long thought that every change needs new training. Then researchers began to find knobs. One direction in the network's inner numbers stands for politeness, another for refusing, a third for flattery. Turn it up, and the whole manner of the answer changes, immediately and without training.

That is **steering**. Its sister is **editing**: you look for the place where a fact is stored and rewrite it.

Both are still more laboratory than workshop. Turn too far and the model starts to babble. And the knobs show something uncomfortable: if a single direction controls whether a model refuses dangerous requests, anyone with access to the weights can switch it off.
# how
### Steering: influencing while it runs
```steps
Contrast: Collect pairs, for example flattering and honest answers to the same question.
Measure: Record the inner values of a middle layer for both.
Subtract: The difference of the averages is the direction.
Apply: Add the direction while the model writes, or remove it.
```

| Technique | Idea |
|---|---|
| **Activation addition** | Add a direction. One pair of words may be enough[^2308.10248] |
| **Representation engineering** | Read and control directions for honesty or fear[^2310.01405] |
| **Directional ablation** | Remove a direction completely. This is how refusing was switched off[^2406.11717] |
| **Persona vectors** | Monitor traits such as flattery, and prevent them already in training[^2507.21509] |
| **Feature steering** | Turn single features of a [sparse autoencoder](topic:interpretability) |

### Editing: changing the weights
| Technique | Idea |
|---|---|
| **ROME** | Find the layer that stores a fact, and change its matrix minimally[^2202.05262] |
| **MEMIT** | The same for thousands of facts at once |
| **With a memory** | Leave the model alone and keep corrections in a separate list |
| **Unlearning** | Remove knowledge on purpose, for example about weapons. It tends to come back. Leaving such texts out *before* training held much better in an experiment[^2508.06601] |

### How to judge an edit
1. **Does it work?** The new answer comes.
2. **Does it generalise?** Also when the question is worded differently.
3. **Does it stay local?** Everything else unchanged.
4. **Do the consequences follow?** If the capital has moved, where do the ministers work? Most methods fail here.

Be careful with reported success. Under realistic conditions one study measured 38.5% where papers had reported 96.8%, and after 1,000 edits in a row the methods failed badly[^2502.11177].

### Steering or simply asking?
In a comparison on two smaller models, a good instruction steered better than every method that reaches inside, and fine-tuning came second. For *recognising* what a model is dealing with, the directions were the best[^2501.17148].

### When to use what
| Goal | Today's best way |
|---|---|
| Correct or update a fact | [Retrieval](topic:rag) |
| Change the tone | [Prompt](topic:prompt-engineering) or [fine-tuning](topic:lora) |
| Understand what a model represents | Steering |
| Watch a trait during training | Persona vectors |
# maths
**Finding and adding a direction.** With activations $h$ from both groups:

$$
v=\bar h_{\text{with}}-\bar h_{\text{without}},\qquad h\leftarrow h+\alpha v
$$

$\alpha>0$ strengthens the trait, $\alpha<0$ weakens it.

**Removing it completely.** With the unit vector $\hat v=v/\lVert v\rVert$:

$$
h'=h-(h^\top\hat v)\,\hat v
$$

**Worked example.** $h=(2,1)$ and $\hat v=(0.6,0.8)$. The share is $h^\top\hat v=1.2+0.8=2$, so

$$
h'=(2,1)-2\,(0.6,0.8)=(0.8,\,-0.6)
$$

Check: $0.8\cdot0.6-0.6\cdot0.8=0$. Nothing of the direction is left, and everything at right angles to it is unchanged.

**Into the weights for good.** In place of every activation, change each matrix $W$ that writes into the running sum:

$$
W'=(I-\hat v\hat v^\top)\,W
$$

Now the model can no longer write this direction at all. It's a change of rank 1.

**Rewriting a fact.** A layer is seen as a memory that returns a value for a key, $Wk=v$. To get $v^*$ for the key $k^*$ while disturbing others as little as possible:

$$
W'=W+\frac{(v^*-Wk^*)\,(C^{-1}k^*)^\top}{(C^{-1}k^*)^\top k^*}
$$

Multiplied by $k^*$ this gives exactly $v^*$. The matrix $C$ contains which keys are common, so that they are spared.
# wrong
> Delete a fact, and it's gone.

Knowledge is stored in several places and can be derived. Other wordings, other languages or a little further training often bring it back.
