# plain
Tip a box of mixed buttons onto a table and you will start sorting them by colour or size without being told to. Nobody gave you the categories. They were in the buttons.

**Unsupervised learning** does this with data. There are no right answers to copy. The machine looks for structure: groups, directions, patterns that repeat.

A newer version has changed everything. Hide a word in a sentence and ask the machine to guess it. Hide a piece of a photo and ask it to fill the gap. The data contains its own answers, so you can use all the text and pictures in the world without paying anyone to label them.

This is called **self-supervised learning**, and it is how every large language model gets its education.
# how
### Finding structure
| Family | Methods | Answers |
|---|---|---|
| **Clustering** | k-means, hierarchical, DBSCAN, Gaussian mixtures | Which items belong together? |
| **Reducing dimensions** | PCA, matrix factorisation, t-SNE, UMAP, autoencoders | Which few directions say most? |
| **Density and anomalies** | Kernel density, isolation forest | What is unusual? |
| **Association** | Market-basket rules | What appears together? |

**k-means** repeats two steps: give every point to its nearest centre, move every centre to the average of its points. You choose the number of groups. **DBSCAN** grows groups from dense areas, finds odd shapes and calls the rest noise. **HDBSCAN** does the same when some groups are denser than others. **Hierarchical** clustering builds a family tree you can cut at any height.

**PCA** finds the directions in which the data varies most. **t-SNE** and **UMAP** draw maps in two dimensions. Neighbours on such a map are meaningful. Distances between far groups and the size of a group mostly aren't.

### Making your own labels
| Approach | The exercise | Examples |
|---|---|---|
| **Next-token prediction** | Guess what comes next | GPT models |
| **Masked prediction** | Fill in what was hidden | BERT; masked autoencoders for images[^2111.06377] |
| **Contrastive** | Two views of one item belong together, others apart | SimCLR[^2002.05709], CLIP |
| **Self-distillation** | Match a slow-moving copy of yourself | [DINOv2](model:dinov2)[^2304.07193], [DINOv3](model:dinov3)[^2508.10104] |
| **Predicting the description** | Guess the *representation* of a hidden part, not its pixels | I-JEPA[^2301.08243], [V-JEPA 2](model:v-jepa-2) |
| **Autoencoding** | Squeeze the input through a bottleneck and rebuild it | VAE[^1312.6114] |

Often the exercise is only an excuse. Nobody needs a machine that fills gaps in photos. What counts is the **representation** learned on the way, which makes later tasks easy with few labels. See [embeddings](topic:embeddings).

### Is the structure real?
Clustering always returns clusters, even in random data. Check that they survive a different random start, a different sample and another method. Then ask whether anyone can do something useful with them.
# maths
**k-means** minimises the distance of points to their centres:

$$
J=\sum_{k}\sum_{x\in C_k}\lVert x-\mu_k\rVert^2
$$

Reassigning points can't raise $J$. Neither can moving a centre, because the mean is the point with the smallest total squared distance. $J$ falls or stays, and there are finitely many groupings, so it always stops. It may stop at a poor one, so run it several times.

**PCA.** With centred data and covariance matrix $\Sigma$, look for the unit direction $v$ with the most variance $v^\top\Sigma v$. Setting the derivative to zero under $\lVert v\rVert=1$ gives

$$
\Sigma v=\lambda v
$$

The directions are eigenvectors, and $\lambda$ is the variance each one explains.

**Contrastive loss.** For item $i$ with its partner $j$ among $N$ candidates, similarity $s$ and temperature $\tau$:

$$
L_i=-\log\frac{e^{s(i,j)/\tau}}{\sum_{k\ne i}e^{s(i,k)/\tau}}
$$

It is ordinary cross-entropy, where the "class" to find is the partner. Without the other items in the sum, the model could give every input the same vector and be perfectly content.
# wrong
> Unsupervised means the machine learns with no guidance at all.

Someone chose the data, the distance, the number of groups or the exercise. In self-supervised learning there are even labels. They just come from the data itself.
