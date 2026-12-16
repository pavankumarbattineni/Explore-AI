# plain
Look at this: *moon becomes noom, star becomes rats, light becomes ▢*. You have never practised this game, and you already know the answer.

Large language models can do that too. You show them a few examples in the prompt, and they carry on in the same way. Nothing in the network changes. They have not been trained for the task, and after the conversation it is gone again.

When this was first seen in 2020, it was a small shock. Nobody had built it in. The model had only ever learned to continue text. But if you read billions of pages, you meet lists, tables and patterns everywhere, and to continue a pattern you first have to recognise it.

It changed how we use computers. A new task no longer needs a programmer or a training run. Three good examples may be enough.
# how
| Name | What you give |
|---|---|
| **Zero-shot** | Only the instruction |
| **One-shot** | One example |
| **Few-shot** | Usually 2 to 10 |
| **Many-shot** | Hundreds or thousands, if the window allows it. Often clearly better than a few, and strong enough to overrule habits from training[^2404.11018] |

[GPT-3](model:gpt-3) showed that the ability grows with the size of the model[^2005.14165].

### Choosing examples
- Choose them **similar** to the case at hand. Searching for the nearest examples each time beats a fixed list.
- **Cover the range**, including a difficult and an unusual case.
- **Balance** the answers. Three times "positive" in a row tempts the model to say it again.
- Mind the **order**. The last example counts most.
- Keep the **format** exactly the same. The model copies it faithfully, mistakes included.

Surprisingly, even examples with *wrong* answers sometimes help a little, because they show the format and the range of possible answers.

### Explanations on offer
| View | What it says |
|---|---|
| **Copying patterns** | [Induction heads](topic:interpretability) find "A came before B" and repeat it. They appear suddenly in training, together with the ability[^2209.11895] |
| **Recognising the task** | The examples select one of many tasks known from training |
| **Learning inside** | The layers carry out something like small training steps on the examples |
| **Bayesian** | The model works out which kind of document this is |

They don't exclude each other, and which one dominates depends on the model and the task.

### When to do something else
| Situation | Better |
|---|---|
| Recent models with clear tasks | A precise [instruction](topic:prompt-engineering), no examples |
| Thousands of examples, used every day | [Fine-tuning](topic:supervised-fine-tuning) |
| Missing knowledge | [Retrieval](topic:rag) |
| The same examples in every call | Keep them, and [cache](topic:cache-engineering) them |
# maths
**What is computed.** With examples $(x_1,y_1),\dots,(x_k,y_k)$ and a question $x$, the model with *fixed* weights $\theta$ gives

$$
P_\theta(y\,|\,x_1,y_1,\dots,x_k,y_k,x)
$$

Training would change $\theta$. Here only the condition changes.

**How an induction head copies.** For the text "… A B … A":
1. A head in an early layer writes into each token which one came before it. B now carries the note "after A".
2. A later head searches from the second A for tokens with the note "after A", finds B, and raises its probability.

At least two layers are needed. In one-layer models the ability is missing, as experiments confirm.

**Learning inside, in the simplest case.** Take linear regression and one gradient step from $w=0$ with rate $\eta$:

$$
w=\eta\sum_iy_ix_i\quad\Rightarrow\quad \hat y=w^\top x=\eta\sum_iy_i\,(x_i^\top x)
$$

The right-hand side is linear attention: the question $x$ asks, the $x_i$ are keys and the $y_i$ are values. So an attention layer *can* carry out a learning step. That large models do exactly this isn't proven.

**The habit of favourite answers.** If the model says "positive" with probability $0.7$ for an *empty* input, its scores are shifted. Dividing by that and rescaling corrects it: $0.6/0.7=0.86$ against $0.4/0.3=1.33$ gives $0.39$ and $0.61$. The decision flips.
# wrong
> It has learned from my examples.

It has used them. The weights are the same as before, and in a new conversation the examples are gone. If you want something to last, put it into the prompt each time, into a memory, or train.
