# plain
You want to adapt a thick textbook to your own course. You could reprint it. Or you could put sticky notes on some pages. The notes are quickly written, take up no space, and if you take them off the book is as before.

**LoRA** puts sticky notes on a neural network. The billions of original numbers stay exactly as they are. Small extra tables are added beside them, and only these are trained. They often make up less than one percent of the model.

Because of that, a job that once needed a data centre now runs on a single graphics card. And you can keep many sets of notes for one book: one for legal texts, one for children's stories, one for each customer. A server loads the big model once and changes the notes within moments.

It became the most widely used way to adapt models, for text as well as for pictures.
# how
```lab
lora
```

Beside a frozen matrix sit two thin ones, $A$ and $B$. Their product is the change. The width between them is called the **rank**.

### The family of sparing methods (PEFT)
| Method | What is trained |
|---|---|
| **LoRA** | Two thin matrices beside selected layers[^2106.09685] |
| **QLoRA** | The same, with the frozen model in 4 bits[^2305.14314] |
| **DoRA** | Direction and size of the weights separately[^2402.09353] |
| **Adapters** | Small layers inserted between the others[^1902.00751] |
| **Prefix tuning** | Extra key and value vectors in each layer[^2101.00190] |
| **Prompt tuning** | A few trained vectors in front of the input[^2104.08691] |
| **IA³** | Only scaling factors for activations |
| **BitFit** | Only the bias terms |

### Choosing settings
- **Rank:** 8 to 32 is enough for style and format. Use 64 or more for new skills with much data.
- **Where:** attention *and* feed-forward layers. Attention alone is usually weaker.
- **Learning rate:** higher than for full fine-tuning, often around $2\cdot10^{-4}$.
- **Alpha:** scales the change. Change one of rank or alpha at a time.

### Memory for a model with 70 billion parameters
```bars
title: GB for weights and optimiser, roughly
Full fine-tuning: 1120
LoRA on 16 bits: 145
QLoRA on 4 bits: 40
```

### In use
Notes can be **merged** into the weights, and then they cost nothing extra. Or they stay separate, and one server swaps them per request, even for thousands of customers[^2606.02437]. Several can be combined, with mixed success. See [model merging](topic:model-merging).

### Tools
[PEFT](tool:peft) is the standard library, [bitsandbytes](tool:bitsandbytes) supplies the 4 bits, [Unsloth](tool:unsloth) makes it fast on small hardware, and [Tinker](tool:tinker) offers it as a service.

### Is it as good as full fine-tuning?
Often yes. Thinking Machines [compared the two](https://thinkingmachines.ai/blog/lora/) in 2025. With data sets of the size usual after pretraining, LoRA reached the same quality, provided it sits beside all layers and not only attention. For [reinforcement learning](topic:grpo) even a small rank was enough. With very large data sets it fell behind. The company also sells training with LoRA, so it isn't neutral.

### Limits
It suits behaviour and style best. For a whole new language or a large body of knowledge, [continued pretraining](topic:continued-pretraining) is better. And an adapter only fits the exact model it was made for.
# maths
**The change.** For a frozen $W\in\mathbb R^{d\times d}$:

$$
W'=W+\frac\alpha r\,BA,\qquad B\in\mathbb R^{d\times r},\;A\in\mathbb R^{r\times d}
$$

**The saving.** In place of $d^2$ numbers, $2dr$ are trained. For $d=4096$ and $r=8$:

$$
\frac{2\cdot4096\cdot8}{4096^2}=\frac{65{,}536}{16{,}777{,}216}=0.39\%
$$

**Why $B$ starts at zero.** Then $BA=0$ and training begins exactly at the original model. But $A$ must not be zero as well. The gradients are

$$
\frac{\partial L}{\partial B}=\frac\alpha r\,G\,A^\top,\qquad\frac{\partial L}{\partial A}=\frac\alpha r\,B^\top G
$$

with $G=\partial L/\partial W'$. If both were zero, both gradients would be zero too, and nothing would ever happen.

**A small example** with $r=1$ and $\alpha=1$:

$$
B=\begin{pmatrix}1\\2\end{pmatrix},\;A=\begin{pmatrix}3&-1\end{pmatrix}\;\Rightarrow\;BA=\begin{pmatrix}3&-1\\6&-2\end{pmatrix}
$$

The second row is twice the first. Rank 1 means all rows are multiples of one another. Such a change is limited, and that is the price.

**In use** you never need $BA$. Compute $Wx+\frac\alpha rB(Ax)$: two thin multiplications with $2dr$ operations.
# wrong
> A higher rank is always better.

Often a small one already brings most of the gain. A high one needs more memory and memorises small data sets more easily.
