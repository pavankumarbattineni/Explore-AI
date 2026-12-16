# plain
A forger paints banknotes. An inspector looks for mistakes. The forger learns from each time they're caught, the inspector from each time they're fooled. After thousands of rounds the notes are practically genuine.

That's a **GAN**, invented in 2014, allegedly after an evening in a pub. Two networks play against each other and get better through it.

The **VAE**, a few months older, is of a calmer nature. Imagine you have to describe every face with just twenty dials: age, smile, hair length. One network sets the dials for a face, a second draws a face from the dials. If the dials are well arranged, you can turn them slowly, and one person becomes another without a jump.

Both have been overtaken by diffusion models. But they aren't gone. They work *inside* them.
# how
### VAE: compress and unpack
```steps
Encode: The picture becomes not a point but a small cloud in the hidden space.
Draw: Take a random point from this cloud.
Decode: Make a picture out of it.
Compare: How similar is it to the original?
Tidy: A penalty pulls all the clouds towards the centre, so there are no gaps between them.
```

The small cloud in place of a point is the whole trick. It forces neighbouring points to mean something similar[^1312.6114].

### GAN: forger and inspector
```steps
Forge: The generator makes a picture out of random numbers.
Inspect: The discriminator sees real and forged ones and gives each a probability.
Inspector learns: To tell them apart better.
Forger learns: To raise the inspector's probability.
Balance: Neither may become much stronger than the other.
```

### Important variants
| Variant | What it brought |
|---|---|
| **DCGAN** (2015) | Convolutions, stable training |
| **Wasserstein GAN** (2017) | A distance that always gives a direction |
| **CycleGAN** (2017) | Horse to zebra without paired examples[^1703.10593] |
| **StyleGAN** (2018) | Deceptively real faces, with controls for style[^1812.04948] |
| **β-VAE** | Dials that each mean *one* thing |
| **VQ-VAE** (2017) | A hidden space made of a fixed set of symbols, so pictures become *tokens*[^1711.00937] |
| **VQ-GAN** | Both together |

### Typical illnesses
| Illness | With | Remedy |
|---|---|---|
| **Mode collapse:** always the same picture | [GAN](model:gan) | Wasserstein, larger batches, show the inspector several at once |
| **Swinging without end** | GAN | Different learning rates, limit gradients |
| **Soft images** | VAE | An additional inspector, better decoder |
| **The space is ignored** | VAE | Raise the penalty slowly |

### Where they live on
- A VAE compresses pictures so that [diffusion](topic:diffusion) becomes affordable. Since 2025 it has competition: **representation autoencoders** use a network that already understands pictures, such as DINO, as the encoder and train only the decoder. Their authors report faster training and better pictures[^2510.11690].
- VQ methods turn sound and images into tokens for [language models](topic:omni-models).
- The inspector helps to turn slow diffusion into a model with one to four steps.
- VAEs find anomalies: what can't be reproduced well is unusual.
# maths
**VAE.** The probability $p(x)=\int p(x|z)p(z)\,dz$ can't be calculated. With an auxiliary distribution $q(z|x)$ there's a lower bound:

$$
\log p(x)\ge\mathbb E_{q(z|x)}[\log p(x|z)]-D_{KL}\big(q(z|x)\,\Vert\,p(z)\big)
$$

The first part says "reproduce well", the second "stay tidy".

**The tidiness penalty** for $q=\mathcal N(\mu,\sigma^2)$ and $p=\mathcal N(0,1)$:

$$
D_{KL}=\tfrac12\big(\mu^2+\sigma^2-1-\ln\sigma^2\big)
$$

For $\mu=1$, $\sigma=0.5$: $\frac12(1+0.25-1+1.386)=0.82$. For $\mu=0$, $\sigma=1$ it's zero.

**Learning through chance.** You can't differentiate a random draw. So write $z=\mu+\sigma\varepsilon$ with $\varepsilon\sim\mathcal N(0,1)$. Chance now stands outside, and $\mu$ and $\sigma$ get a gradient.

**GAN:**

$$
\min_G\max_D\;\mathbb E_x[\log D(x)]+\mathbb E_z[\log(1-D(G(z)))]
$$

For a fixed $G$ the best inspector is $D^*(x)=\frac{p_{\text{data}}(x)}{p_{\text{data}}(x)+p_G(x)}$. If the forger is perfect, $D^*=\frac12$ everywhere, and the value is $2\ln\frac12=-1.386$. The inspector can only guess.
# wrong
> GANs are obsolete.

For the best picture quality, diffusion took their place. But part of the GAN's bad name came from old recipes: in 2025 a version with a better-behaved loss and a modern network dropped the usual tricks and beat StyleGAN2 on standard tests of small pictures[^2501.05441]. Where a picture has to appear in *one* step and within milliseconds, the idea of forger and inspector is still in use.
