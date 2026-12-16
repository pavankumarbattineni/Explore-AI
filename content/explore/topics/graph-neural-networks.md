# plain
To guess what music someone likes, you could ask about them. It often works better to ask about their friends, and their friends' friends.

Much of the world is like that: things and the connections between them. Atoms joined by bonds. Roads joined at junctions. Accounts that send each other money. Pictures are grids and text is a line, but these are networks with no fixed shape and no first element.

A **graph neural network** is made for them. Every point gathers news from its neighbours and updates its own description. Then they all do it again. After three rounds, each point knows something about everything within three steps.

It is how computers now predict whether a molecule could be a medicine, or how long your journey will take.
# how
A graph has **nodes** (the things) and **edges** (the connections). Each carries numbers that describe it. One layer is one round of **message passing**:

```steps
Send: Every neighbour prepares a message from its own description.
Combine: A node joins the messages in a way that ignores their order.
Update: It mixes the result into its own description.
Repeat: After k rounds it has heard from nodes k steps away.
```

### The main types
| Network | How neighbours are combined |
|---|---|
| **GCN** | An average, weighted by how many connections each has[^1609.02907] |
| **GraphSAGE** | A learned summary of a *sample* of neighbours, so it copes with huge graphs |
| **GAT** | [Attention](topic:attention): some neighbours count more |
| **GIN** | A sum, which can tell more graphs apart |
| **Equivariant networks** | Respect rotation in space, for molecules and proteins |
| **Graph transformers** | Every node sees every other, plus hints about the graph's shape |

### Three kinds of question
- **About a node:** is this account fraudulent?
- **About an edge:** will these two people connect? Does this drug act on that protein?
- **About the whole graph:** is this molecule toxic? The node vectors are *pooled* into one.

### Where it is used
Chemistry and materials, traffic, fraud, [recommendation](topic:recommender-systems) and chip design. [GraphCast](model:graphcast) places a mesh of points around the globe and predicts the weather ten days ahead. A company's database is a graph too, when rows point to rows in other tables. [Learning on that graph directly](topic:tabular-time-series) can save building features by hand[^2407.20060].

### Known limits
| Problem | What helps |
|---|---|
| **Over-smoothing:** after many rounds all nodes look alike | Few layers, residual connections |
| **Over-squashing:** too much news through one narrow link | Extra edges, attention across the graph |
| **Size:** neighbours of neighbours multiply quickly | Sampling, splitting the graph |

### Newer isn't always better
Graph transformers were often reported to beat the older networks. A careful comparison in 2024 tuned GCN, GraphSAGE and GAT properly, and they matched or beat the newer ones on 17 of 18 datasets[^2406.08993]. In 2025 a group of researchers warned that the field's tests are too narrow and too far from real use to show progress[^2502.14546]. So tune a simple network well before you reach for a complicated one.

[PyTorch Geometric](tool:pyg) has ready layers and datasets, and [NetworkX](tool:networkx) is handy for exploring small graphs.
# maths
**The general form.** Node $v$ with neighbours $N(v)$ updates its vector as

$$
h_v^{(l+1)}=\phi\Big(h_v^{(l)},\ \bigoplus_{u\in N(v)}\psi\big(h_v^{(l)},h_u^{(l)},e_{uv}\big)\Big)
$$

$\bigoplus$ must not depend on the order: a sum, a mean or a maximum.

**GCN in matrix form.** With adjacency matrix $A$, add self-loops, $\tilde A=A+I$, and let $\tilde D$ hold the degrees:

$$
H^{(l+1)}=\sigma\big(\tilde D^{-1/2}\tilde A\tilde D^{-1/2}H^{(l)}W^{(l)}\big)
$$

The two factors with $\tilde D$ stop well-connected nodes from drowning out the rest.

**Why the sum matters.** Suppose node A has neighbours with values $(1,1)$ and node B has $(1,1,1)$. Mean and maximum give 1 for both. Only the sum, $2$ against $3$, tells them apart.

**Link to attention.** Take a graph in which everything is connected and combine with attention weights. The formula becomes one head of [self-attention](topic:attention). A Transformer is a graph network on a complete graph, with position added.
# wrong
> Data with connections always needs a graph network.

Often the links add little. Try boosted trees first, with simple features such as the number of neighbours and their average. If the graph network can't beat that, the structure wasn't carrying much.
