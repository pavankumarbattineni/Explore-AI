# plain
Someone goes home through fog, step by step, changing direction all the time. They get there. But they've walked a wide arc.

[Diffusion](topic:diffusion) is like this. **Flow matching** asks: why not a straight road?

The idea is astonishingly simple. Take a picture of pure noise and a real picture. Draw a straight line between them. At every point of the line you know exactly in which direction to go, and that's what the network learns. Later you put it down somewhere in the noise, it says "that way", and you follow.

Because the paths are straighter, fewer steps are enough. That's why most new image, video and speech models use this method, and it's even used to move robot arms.

And those in a great hurry train a second model that jumps to the destination in a single leap.
# how
### Training
```steps
Draw: A noise picture and a real picture.
Mix: Choose a random point in time and mix both in that proportion.
Ask: In which direction and how fast do I have to go?
Compare: The right answer is simply real picture minus noise.
Adjust: As with any other network.
```

Compared with diffusion there's no complicated noise schedule, and the target is easier to understand[^2210.02747].

### Why aren't the paths perfectly straight?
Many lines cross. At a crossing the network can give only *one* direction, so it gives the average. The path bends. Two remedies:

| Remedy | Idea |
|---|---|
| **Straightening again** (rectified flow)[^2209.03003] | Let the finished model generate pairs of noise and picture, and train on these. They cross less |
| **Better pairs** (optimal transport) | Match each noise with the nearest picture in the batch |

### Fewer steps
| Method | Steps |
|---|---|
| Diffusion, 2020 | 1,000 |
| with better samplers | 20 to 50 |
| Flow matching | 10 to 30 |
| **Distilled** | 1 to 4 |
| **Consistency models:** from every point of the path straight to the destination[^2303.01469] | 1 to 4 |
| **Mean flow:** learn the *average* velocity over a stretch[^2505.13447] | 1 to 2 |
| **Drifting:** shift the model's results towards the real ones *during training*[^2602.04770] | 1 |

### One step without a teacher
Distillation needs a finished slow model. Since 2025 several methods train a one-step model directly. **Mean flow** showed the way. **Drifting** followed in February 2026 and gives up the idea of a path altogether. In October 2026 a simpler recipe, **priming**, first practised plain noise removal and then compared whole groups of results with real ones. Its authors report the best one-step score so far on a standard test, for about a tenth of the computing[^2610.20331].

These figures come from the authors and mostly from small pictures of 256 by 256.

### Where it's used
[FLUX](model:flux-1) ([tool](tool:flux)) and Stable Diffusion 3, for which a large study compared the variants[^2403.03206]. Video models such as [Wan](model:wan-2.1). [Speech synthesis](topic:text-to-speech). [Robot control](topic:robotics-vla), where a movement arises from noise. And proteins.

### In practice
- **Time points** in the middle are the hardest, so they're practised more often.
- **Large pictures** need a shift towards more noise, because neighbouring pixels reveal a lot.
- **Guidance** works as in diffusion. In some models it's already built in by distillation ("guidance-distilled"), and then a negative prompt has no effect.
- **The solver:** Euler is simple. Heun needs twice the work per step and fewer steps.
# maths
**The path** from noise $x_0$ to the picture $x_1$, and its velocity:

$$
x_t=(1-t)\,x_0+t\,x_1,\qquad\frac{dx_t}{dt}=x_1-x_0
$$

**Training goal:**

$$
L=\mathbb E\big\lVert v_\theta(x_t,t)-(x_1-x_0)\big\rVert^2
$$

**Example.** $x_0=-1$, $x_1=2$: the velocity is $3$ everywhere. At $t=0.25$ you're at $-0.25$. From there, one step of length $0.75$ leads to $-0.25+0.75\cdot3=2$. Exactly the destination.

**Where the bend comes from.** Let the data be only $-1$ and $+1$, half and half, and the noise be 0. At $t=0$ the best answer is the average of $-1$ and $+1$, so $0$. The network doesn't know where to go, and only later decides for a side.

**Generating** means solving an equation step by step:

$$
x_{t+h}=x_t+h\,v_\theta(x_t,t)
$$

The error of a step grows with the bend, about $\frac{h^2}2\lVert\ddot x\rVert$. On a straight path $\ddot x=0$, and *one* step is enough, however large.

**Related to diffusion.** With Gaussian noise the same calculation can be written with $x_t=a_tx_1+b_t\varepsilon$. Diffusion chooses $a_t^2+b_t^2=1$, flow matching $a_t+b_t=1$. Noise, picture and velocity can be converted into one another.

**Consistency:** one function for all points of *one* path, $f_\theta(x_t,t)=f_\theta(x_{t'},t')$, with $f_\theta(x_1,1)=x_1$. Whoever fulfils that jumps from anywhere to the end.
# wrong
> It's something completely different from diffusion.

With normally distributed noise both are two views of the same family and can be converted into each other. Flow matching is the simpler way of writing it and has the straighter standard path.
