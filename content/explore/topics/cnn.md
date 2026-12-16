# plain
Slide a small magnifying glass over a photo, looking for just one thing, say a vertical edge. Mark every place where you find it. Do it again with another glass that looks for curves, and another for a certain texture.

Now lay the marks on top of each other and look again. Two curves and an edge in the right places make an ear. An ear, an eye and a nose make a cat.

That is a **convolutional network**. Its glasses are small grids of numbers called **filters**, and nobody designs them. The network learns which ones are useful.

Because the same glass is used everywhere, a cat is recognised in any corner of the picture. And because each glass is tiny, the network needs far fewer weights than if every pixel were connected to everything.
# how
```lab
convolution
```

A filter, often 3 by 3, moves across the image. At each position it multiplies the numbers it covers by its weights and adds them up. The result is a **feature map**: bright where the pattern was found.

### The building blocks
| Piece | What it does |
|---|---|
| **Convolution** | Looks for local patterns with shared weights |
| **Stride** | Moves in larger steps and shrinks the map |
| **Padding** | Adds a border so the size is kept |
| **Pooling** | Keeps the strongest or average value of a patch |
| **1×1 convolution** | Mixes channels without looking sideways |
| **Dilated** | Leaves gaps to see further at the same cost |
| **Grouped** | Splits the channels into groups that don't mix |
| **Depthwise separable** | Filters each channel alone, then mixes. Made for phones |
| **Transposed** | Makes maps larger, for output images |

The **receptive field** is the part of the image a unit can see. Each layer widens it, so early layers see edges and late ones see objects.

### The designs that mattered
| Network | Year | Idea |
|---|---|---|
| Neocognitron | 1980 | Layers of local, shared detectors[^10.1007/BF00344251] |
| [LeNet-5](model:lenet-5) | 1998 | Trained end to end to read digits[^10.1109/5.726791] |
| [AlexNet](model:alexnet) | 2012 | GPUs, ReLU and dropout. Won ImageNet by a wide margin[^10.1145/3065386] |
| [VGG](model:vgg16) | 2014 | Only small 3×3 filters, but many layers[^1409.1556] |
| Inception | 2014 | Several filter sizes side by side |
| [ResNet](model:resnet-152) | 2015 | [Shortcuts](topic:residual-connections), so depth could pass 100 layers |
| MobileNet, EfficientNet | 2017 on | Small and fast |
| ConvNeXt | 2022 | Borrowed ideas back from Transformers |

### CNN or vision transformer?
A CNN has two assumptions built in: nearby pixels belong together, and a pattern means the same everywhere. With little data that is a great help. A [vision transformer](topic:vision-transformers) must learn both, so it needs more data or pretraining, but it connects distant parts of the picture from the first layer. Many systems combine them.

The two also teach each other. Meta's [DINOv3](model:dinov3), a very large vision transformer trained without labels, was used in 2025 to teach a family of small ConvNeXt networks for devices with little computing power[^2508.10104].

Convolutions also work on sound, text and any signal with neighbours. In practice you rarely start from nothing: take a pretrained network and fine-tune the last layers.
# maths
**The operation.** For image $X$ and filter $K$ of size $k\times k$:

$$
Y_{ij}=\sum_{u=0}^{k-1}\sum_{v=0}^{k-1}K_{uv}\,X_{i+u,\,j+v}+b
$$

**Output size.** With input width $n$, padding $p$ and stride $s$:

$$
\left\lfloor\frac{n+2p-k}{s}\right\rfloor+1
$$

For $n=224$, $k=3$, $p=1$, $s=2$: $\lfloor223/2\rfloor+1=112$.

**Parameters.** A 3×3 layer from 64 to 128 channels has

$$
3\cdot3\cdot64\cdot128+128=73{,}856
$$

whatever the size of the image. A fully connected layer between two $224\times224$ maps with one channel each would need $50{,}176^2\approx2.5$ billion.

**Depthwise separable** splits the job: $3\cdot3\cdot64+64\cdot128=8{,}768$ weights, about 8.4 times fewer.

**Receptive field.** With stride 1, $L$ layers of size $k$ see $1+L(k-1)$ pixels. Three 3×3 layers see 7 pixels, like a single 7×7 layer, but with $27$ weights per channel pair in place of $49$ and two more non-linear steps. That was VGG's argument.
# wrong
> Transformers made convolutional networks obsolete.

They are no longer the only choice, but they remain common where speed, small size or little data matter: phones, cameras, factories and medical images.
