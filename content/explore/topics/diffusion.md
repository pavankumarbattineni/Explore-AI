# plain
Put a drop of ink into a glass of water. It spreads, forms threads, gets paler, and in the end the water is evenly grey. This always happens on its own. The reverse never does.

Now imagine you had filmed it and ran the film backwards. Grey water draws together into a drop.

**Diffusion models** learn the backwards film. You take millions of pictures and slowly cover each with noise until only flickering is left. At every stage the network practises one thing: "Which part of this is noise?"

Once it can do that, the magic begins. You give it *pure* flickering that never was a picture. It removes a little of what it takes for noise. And again. After a few dozen steps there's a picture that nobody has ever seen.
# how
```lab
diffusion
```

### Training
```steps
Take: A picture from the collection, with its description.
Choose: A random stage between hardly noisy and nothing but noise.
Add noise: Mix in random noise of this strength. One calculation is enough, no step-by-step needed.
Guess: The network sees the noisy picture, the stage and the description, and guesses the noise.
Correct: Compare with the real noise and adjust.
```

### Generating
Start with noise, let the network guess, subtract a part, repeat. At every step all the pixels are worked on at the same time. The coarse comes first (light, shapes), details last.

### The techniques
| Technique | Idea |
|---|---|
| **Noise schedule** | How fast is noise added? |
| **What is predicted** | The noise, the clean picture or a mixture ("v"). Predicting the clean picture lets a plain Transformer work directly on large pixel patches[^2511.13720] |
| **The network** | First a U-Net, now mostly a **diffusion Transformer**[^2212.09748] |
| **Guidance** | Calculate with and without the prompt and exaggerate the difference[^2207.12598] |
| **Negative prompt** | Push away from something: "not blurred" |
| **Latent** | Calculate in a compressed space, many times cheaper. [Stable Diffusion](model:stable-diffusion) |
| **Faster samplers** | DDIM, DPM-Solver: 20 steps in place of 1,000 |
| **[Flow matching](topic:flow-matching)** | Straighter paths |
| **Distilling** | A student learns to do it in 1 to 4 steps |
| **One step from the start** | Trained without a teacher. See [flow matching](topic:flow-matching) |
| **Image to image** | Start with a lightly noisy picture in place of pure noise |
| **Filling in** | Regenerate only one area |

### Where the idea comes from
The basic principle was described in 2015, inspired by physics[^1503.03585]. [DDPM](model:ddpm) made it practical in 2020 with a simple training goal[^2006.11239]. Shortly afterwards it was shown that several approaches are the same thing from different viewpoints[^2011.13456].

### What else it can do
Besides pictures: [video](topic:video-generation), [speech](topic:text-to-speech), music, [3D](topic:three-d-models), molecules, robot movements and even [text](topic:diffusion-language-models).

### Trying it out
[Diffusers](tool:diffusers) contains practically all the models and samplers for Python.

| Setting | Too low | Too high |
|---|---|---|
| **Steps** | Unfinished | No more gain, only time |
| **Guidance** | Ignores the prompt | Garish, everything looks alike |
| **Strength** (image to image) | Hardly any change | The original is gone |
# maths
**Noise in one step.** With a schedule $\bar\alpha_t$ that falls from 1 to 0:

$$
x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\varepsilon,\qquad\varepsilon\sim\mathcal N(0,I)
$$

The squares of the two factors add up to 1. If the data are scaled to a spread of 1, the total spread therefore stays the same.

**Example.** One pixel $x_0=2$, noise $\varepsilon=-1$, $\bar\alpha=0.5$: $x_t=0.707\cdot2-0.707\cdot1=0.707$. If the network guesses $\varepsilon$ exactly, the original follows:

$$
x_0=\frac{x_t-\sqrt{1-\bar\alpha_t}\,\varepsilon}{\sqrt{\bar\alpha_t}}=\frac{0.707+0.707}{0.707}=2
$$

**Training goal:**

$$
L=\mathbb E_{x_0,\varepsilon,t}\big\lVert\varepsilon-\varepsilon_\theta(x_t,t)\big\rVert^2
$$

The best possible answer is the *average* of all noises that fit $x_t$. At high noise many pictures fit, and the average is blurred. That's why many small steps are needed: each makes the matter clearer.

**A picture of the same thing:** guessing noise means knowing the direction in which data become more likely,

$$
\nabla_x\log p_t(x)\approx-\frac{\varepsilon_\theta(x,t)}{\sqrt{1-\bar\alpha_t}}
$$

Generating is walking uphill towards more probable pictures.

**Guidance** with strength $w$:

$$
\hat\varepsilon=\varepsilon_\varnothing+w\,(\varepsilon_c-\varepsilon_\varnothing)
$$

With $\varepsilon_\varnothing=0.2$, $\varepsilon_c=0.5$ and $w=7.5$: $\hat\varepsilon=2.45$. Far beyond what the network itself proposed. That makes pictures fit the prompt better and, if overdone, garish.
# wrong
> It looks for suitable pieces in existing pictures.

It starts from pure noise and follows learned patterns. There are no stored pictures to take anything from. But some originals can be reproduced nevertheless, above all those that were repeated often in training. Researchers got more than a thousand training pictures back out of such models[^2301.13188].
