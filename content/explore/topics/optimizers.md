# plain
You are on a hillside in thick fog and want to reach the valley. You can't see it, but you can feel which way the ground slopes under your feet. So you take a step downhill, feel again, and step again.

Training a network is that walk. The slope is the **gradient**, and the **optimiser** decides what to do with it: how big a step to take, whether to keep some momentum, and whether to treat every direction alike.

Steps that are too small take forever. Steps that are too big jump over the valley and up the other side. Good optimisers adjust themselves as they go, so that steep and gentle directions both make progress.

It sounds like a detail. For a model that costs millions to train, a better way of stepping saves a large part of the bill.
# how
Nobody computes the slope over all the data. Each step uses a small random **batch**, so the direction is slightly wrong every time and right on average. This is **stochastic gradient descent**.

### The optimisers
| Optimiser | What it adds |
|---|---|
| **SGD** | The plain step against the gradient |
| **Momentum, Nesterov** | A running average of past gradients, like a heavy ball |
| **AdaGrad, RMSProp** | Smaller steps for weights whose gradients are large |
| **Adam** | Momentum and per-weight steps together[^1412.6980] |
| **AdamW** | Adam with weight decay kept separate[^1711.05101]. The usual default |
| **Lion, Adafactor** | Less memory per weight |
| **Shampoo, SOAP** | Learn how directions interact |
| **Schedule-free** | Averages the weights, so no decay plan is needed |
| **Muon** | Treats a weight matrix as a whole and evens out its directions[^2502.16982] |

Adam stores two extra numbers for every weight, so optimiser state takes more memory than the weights themselves. Muon needs one. It is meant for weight matrices; embeddings and biases stay with AdamW.

### Is Muon better?
Muon was [published by Keller Jordan](https://kellerjordan.github.io/posts/muon/) in 2024. Moonshot AI then used it for a large model and reported needing about half the computing of AdamW[^2502.16982]. [Kimi K2](model:kimi-k2)[^2507.20534] and [DeepSeek V4](model:deepseek-v4-pro) were trained with it, and it is [built into PyTorch](https://docs.pytorch.org/docs/2.9/generated/torch.optim.Muon.html). Independent tests are more careful:
- With every optimiser well tuned, the gain shrank from 1.4 times to 1.1 times as models grew to 1.2 billion weights[^2509.02046].
- In larger runs at NVIDIA, Muon and an improved SOAP beat AdamW, most clearly with very large batches[^2607.20548].
- A study of November 2026 found that after fine-tuning AdamW can come out ahead, if there was enough pretraining data[^2611.03633].

So the choice is open again after years of AdamW, and the answer depends on size, batch and what comes after.

### The learning rate is the main dial
- **Warm-up** starts small for the first few hundred or thousand steps.
- **Cosine or linear decay** then lowers it towards the end.
- **One-cycle** goes up and down once, for short trainings.
- **Larger batches** allow larger steps, up to a point.
- A quick **range test** raises the rate until the loss explodes. Choose a value well below that.

### Keeping it stable
**Gradient clipping** cuts a step that is too long. **Weight decay** pulls weights towards zero. An **exponential moving average** of the weights is often better than the final weights, and is standard for [diffusion models](topic:diffusion).

### Reading the loss curve
| You see | It usually means |
|---|---|
| Loss becomes NaN | Rate too high, or a numeric overflow |
| Loss jumps and recovers | Bad batch, or rate near the limit |
| Loss flat from the start | Rate far too low, or a bug |
| Training falls, validation rises | Overfitting, not an optimiser problem |
# maths
**SGD with momentum:**

$$
v_t=\beta v_{t-1}+g_t,\qquad \theta_t=\theta_{t-1}-\eta\,v_t
$$

In a steady direction $v$ grows to $g/(1-\beta)$. With $\beta=0.9$ that is ten times the gradient. Directions that flip sign cancel out.

**Adam** keeps averages of the gradient and its square:

$$
m_t=\beta_1m_{t-1}+(1-\beta_1)g_t,\qquad v_t=\beta_2v_{t-1}+(1-\beta_2)g_t^2
$$

Both start at zero, so early values are too small. Dividing by $1-\beta^t$ corrects that:

$$
\theta_t=\theta_{t-1}-\eta\,\frac{\hat m_t}{\sqrt{\hat v_t}+\epsilon},\qquad \hat m_t=\frac{m_t}{1-\beta_1^t},\quad \hat v_t=\frac{v_t}{1-\beta_2^t}
$$

On the first step $\hat m_1=g$ and $\hat v_1=g^2$, so every weight moves by about $\eta$, whatever the size of its gradient.

**AdamW** adds $-\eta\lambda\theta_{t-1}$ outside the fraction. Inside it, the decay would be divided by $\sqrt{\hat v_t}$, and weights with large gradients would hardly decay at all.

**Muon** takes the averaged gradient $M$ of a whole weight matrix and writes it as $M=U\Sigma V^\top$. It then steps along

$$
UV^\top
$$

All the strengths in $\Sigma$ are replaced by 1, so weak directions move as far as strong ones. A few matrix multiplications approximate this, without computing $U$, $\Sigma$ and $V$.

**Too large a step.** On the curve $L=\frac12a\theta^2$, one step gives $\theta\leftarrow(1-\eta a)\theta$. It shrinks only if $\eta<2/a$. The steepest direction sets the limit, and the flattest direction then moves slowly. Adaptive methods exist to even out that difference.
# wrong
> The optimiser finds the best possible weights.

It finds good ones. A large network has a vast number of different solutions that are about equally good, and reaching any of them is enough.
