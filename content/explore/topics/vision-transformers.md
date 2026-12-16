# plain
Cut a photo into small squares, like stamps. Lay them in a row and read them like the words of a sentence.

It sounds like a strange idea. A picture isn't a sentence. For thirty years special networks were built for seeing, networks that scan an image with small windows. Then in 2020 someone tried simply giving the stamps to a [Transformer](topic:transformer), the machine for text. With enough pictures for practice, it was better.

The charm lies in the simplicity. Suddenly images and text speak the same language, and you can put both into one model. Nearly everything that "sees" today, from the chatbot that reads your photo to the generator that paints pictures, is built on these stamps.

It doesn't see as we do, though. It compares stamps. Sometimes that's better than our eyes, and sometimes it goes astray in ways that make you laugh.
# how
```steps
Cut: Divide the picture into patches, usually 14 or 16 pixels wide.
Project: Every patch becomes a vector.
Place: Each gets information about where it was.
Compare: Attention connects every patch with every other, layer after layer.
Use: One summary for "What is it?", or all the vectors for "Where is what?".
```

The [Vision Transformer](model:vit) appeared in 2020[^2010.11929].

### Compared with [convolutional networks](topic:cnn)
| | CNN | Vision Transformer |
|---|---|---|
| View | From small to large | Everything from the start |
| Prior knowledge | Neighbours belong together | Hardly any, must learn it |
| Little data | Better | Worse |
| Very much data | Good | Better |
| Together with text | Awkward | Natural |

**Swin** looks in windows that shift from layer to layer, and so brings some of the CNN's habits back[^2103.14030].

### Learning without labels
| Method | Exercise |
|---|---|
| **MAE** | Hide 75% of the patches and reconstruct them |
| **DINO** | Two sections of the same picture should get the same description[^2104.14294] |
| **[DINOv2](model:dinov2)** | The same on a large scale, with features for nearly everything[^2304.07193] |
| **[DINOv3](model:dinov3)** (2025) | Larger again, up to 7 billion weights, and with sharper features for single patches[^2508.10104] |
| **[CLIP](topic:vision-language-models)** | Match pictures with their captions. [SigLIP 2](model:siglip-2) adds exercises like those above[^2502.14786] |
| **JEPA** | Predict the *meaning* of the hidden parts, not the pixels. See [world models](topic:world-models) |

### A curious flaw
Large vision transformers turned some dull patches, such as plain sky, into scratch paper for their own calculations. That left bright specks in their maps of the picture. The cure is simple: give the network a few spare tokens, called **registers**, to write on[^2309.16588].

### What it's used for
| Task | Example |
|---|---|
| **Classifying** | Which plant is this? |
| **Finding** | DETR: one question per object, no tricks with overlapping boxes |
| **Cutting out** | [Segment Anything](model:sam): one click, and the object is outlined[^2304.02643] |
| **Measuring depth** | From a single photo |
| **Foundation for** | [Vision-language models](topic:vision-language-models), [image generation](topic:image-generation), [robots](topic:robotics-vla) |

More on the tasks under [computer vision](topic:computer-vision-tasks).

### Practical tips
With a few hundred pictures of your own: freeze a finished model such as DINOv2 or DINOv3 (mind their different licences) and train only a small classifier on top. That's quick and usually surprisingly good. Small objects need high resolution or cutting into tiles. Keep the ratio of height to width. And test with pictures from *your* camera, not from the internet.
# maths
**How many patches?** For height $H$, width $W$ and patch side $P$:

$$
n=\frac{H\,W}{P^2},\qquad\frac{224^2}{16^2}=196
$$

Each patch has $16\cdot16\cdot3=768$ numbers and is mapped by *one* matrix to the model's width.

**Why resolution is expensive.** Twice the side length means four times as many patches and, with attention between all of them, 16 times the comparisons:

| Image | Patches | Comparisons |
|---|---|---|
| 224 | 196 | 38,416 |
| 448 | 784 | 614,656 |
| 896 | 3,136 | 9,834,496 |

**Windows as a way out (Swin).** Attention only within windows of $M\times M$ patches costs $n\,M^2$ in place of $n^2$. For $n=3{,}136$ and $M=7$: $153{,}664$, 64 times less. In the next layer the windows are shifted, so that information travels further.

**What MAE saves.** If the encoder sees only 25% of the patches, its attention costs only

$$
0.25^2=6.25\%
$$

and at the same time the exercise becomes harder and more instructive.

**Positions at a different size.** The model was trained with $14\times14$ places and now gets $28\times28$. The table of positions is enlarged like an image, by interpolating between neighbours.
# wrong
> Vision Transformers see the way we do.

They compare patches. In 2017 a printed sticker made convolutional networks call a banana a "toaster", while a person [would only laugh](https://arxiv.org/abs/1712.09665). Vision transformers have the same kind of weakness: changing a single patch in the right way can be enough[^2203.08392]. See [robustness](topic:adversarial-robustness).
