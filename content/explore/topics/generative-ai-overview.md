# plain
There are different ways of learning to paint like a master.

You can work stroke by stroke from top left to bottom right. You can summarise a picture in a few words and paint it again from memory. You can be a forger and have an inspector look over your shoulder until they no longer notice anything. Or you can look into fog and clear it away little by little until a picture stands there.

All these ways really exist in AI. **Generative AI** is the collective name: models that don't judge whether there's a cat in the picture but make a *new* picture of a cat.

Each way has its strengths. One is best for text, another for images, a third is quickest. And most well-known products secretly combine two or three of them.
# how
### The five families
| Family | Idea | Strength | Weakness |
|---|---|---|---|
| **Piece by piece** (autoregressive) | Guess the next word, the next patch | Text, code. Exactly measurable | Slow with large pictures |
| **[VAE](topic:gans-vaes)** | Compress, then unpack | Quick, orderly space | Soft images |
| **[GAN](topic:gans-vaes)** | Forger against inspector | Sharp, at once | Difficult to train, little variety |
| **Normalising flow** | A reversible transformation | Exact probability | Restricted in construction |
| **[Diffusion](topic:diffusion) and [flow matching](topic:flow-matching)** | Remove noise in many steps | Images, video, sound | Many steps |

On the edge there are also [energy-based models](topic:energy-based-models), and [diffusion for text](topic:diffusion-language-models).

### What's used where?
| Product | Inside |
|---|---|
| Chat | Piece by piece |
| Images | Diffusion in the compressed space of a VAE, or pieces from a language model |
| Video | Diffusion over space *and* time |
| Speech | Sound tokens piece by piece, or flow matching |
| Music | Both |
| Proteins | Diffusion, see [AI for science](topic:ai-for-science) |

### How to steer
```steps
Condition: Text, image, melody or sketch is included in the calculation.
Guidance: Exaggerate the difference between "with" and "without" a description.
Control: Specify edges, poses or depth exactly.
Adapt: Teach a person or a style with a few examples.
Choose: Generate several and take the best.
```

### The triangle
Quality, variety, speed: you get two easily, the third is hard. GANs were fast and sharp, but monotonous. Diffusion is good and varied, but slow. Much of the research of recent years is trying to outwit this triangle. The newest methods move the many steps into the training, so that one step is enough afterwards[^2602.04770].

### How is it measured?
For images, usually **FID**: how similar are the statistics of generated and real pictures? And people who choose which of two is better. For text, see [evaluating language models](topic:llm-evaluation).

### Learning more
Microsoft's free course [Generative AI for Beginners](tool:generative-ai-for-beginners) takes you through practical examples.
# maths
**The common goal.** Real data follow an unknown distribution $p_{\text{data}}$. Look for a model $p_\theta$ close to it:

$$
\min_\theta D_{KL}(p_{\text{data}}\Vert p_\theta)\;\Leftrightarrow\;\max_\theta\mathbb E_{x\sim p_{\text{data}}}[\log p_\theta(x)]
$$

The families differ in how they deal with $p_\theta(x)$:

| Family | $p_\theta(x)$ |
|---|---|
| Piece by piece | exact: $\prod_tp(x_t\mid x_{<t})$ |
| Flow | exact, by a change of variables |
| VAE, diffusion | a lower bound |
| GAN | never calculated, only sampled |

**Flow.** With $x=f(z)$ invertible and $z$ from a normal distribution:

$$
\log p(x)=\log p_z\big(f^{-1}(x)\big)+\log\left|\det\frac{\partial f^{-1}}{\partial x}\right|
$$

Example $x=2z+1$: at $x=1$, $z=0$ with density $0.399$, and the factor is $\frac12$. So $p(1)=0.199$. Stretched to twice the width, half as high.

**FID** compares mean and covariance of features from real ($r$) and generated ($g$) images:

$$
\lVert\mu_r-\mu_g\rVert^2+\text{Tr}\big(\Sigma_r+\Sigma_g-2(\Sigma_r\Sigma_g)^{1/2}\big)
$$

In one dimension it's $(\mu_r-\mu_g)^2+(\sigma_r-\sigma_g)^2$. Those who produce only *one* perfect picture have $\sigma_g=0$ and are punished.
# wrong
> Generative AI assembles things from a database.

It contains no pictures, only numbers in which patterns are stored. It can, however, reproduce things it saw very often almost unchanged. That's a real problem, see [copyright](topic:copyright-consent).
