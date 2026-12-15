# plain
Tear a book into single words and throw them in a bag. "Dog bites man" and "man bites dog" are now the same thing.

A Transformer has this problem by nature. It looks at all words at once, and nothing in the calculation says which came first. So the order has to be added on purpose. That is **positional encoding**: page numbers for words.

You could simply number them 1, 2, 3. But what usually matters isn't that a word stands at place 4,017. It is that it stands two places *before* another one. So modern models use something more like the hands of a clock. Each word's numbers are turned by an angle that depends on its place. When two words are compared, only the difference between their angles counts, and that is their distance.

It also decides how much text a model can handle. A model trained on short texts has never seen certain angles, and there it starts to stumble.
# how
```lab
position
```

| Method | Idea | Used in |
|---|---|---|
| **Sinusoidal** | Add waves of different speeds to each word | The first Transformer |
| **Learned** | A trained vector for each place | BERT, GPT-2, GPT-3. Can't go beyond the last one |
| **Relative** | A learned bonus for each distance | T5 |
| **ALiBi** | Lower the score in proportion to distance[^2108.12409] | [BLOOM](model:bloom) |
| **RoPE** | Rotate queries and keys by their place[^2104.09864] | Nearly all recent language models |
| **2D and 3D RoPE** | Separate turns for height, width and time | Images, video |
| **None** | Order leaks in through the [mask](topic:attention) alone | Experiments |

### RoPE, step by step
```steps
Pair: Group the numbers of each query and key in twos, like points on a plane.
Turn: Rotate each pair by an angle proportional to the word's place.
Vary: The first pairs turn fast, the last ones very slowly.
Compare: In the dot product only the difference of the angles remains.
```

Fast pairs tell neighbours apart. Slow pairs tell the start of a book from its end. The values aren't rotated, only queries and keys.

### Stretching a model to longer text
| Technique | Idea |
|---|---|
| **Position interpolation** | Squeeze the places: treat 8,000 as 2,000 |
| **NTK-aware scaling** | Change the base, so fast pairs stay exact and slow ones stretch |
| **YaRN** | Treat each pair by its speed and adjust the sharpness of attention[^2309.00071] |
| **A larger base from the start** | 1,000,000 in place of 10,000 |

All of these are cheap compared with training again, and all need at least a short training on long texts afterwards. See [long context](topic:long-context).
# maths
**The need.** Self-attention without positions treats order as irrelevant: shuffle the input and the output is the same, shuffled. (The causal mask breaks this a little.)

**The rotation.** For pair $i$ of a vector of size $d$, let $\theta_i=10000^{-2i/d}$. At place $m$ turn the pair by $m\theta_i$:

$$
R(m\theta_i)=\begin{pmatrix}\cos m\theta_i&-\sin m\theta_i\\ \sin m\theta_i&\cos m\theta_i\end{pmatrix}
$$

**Why only the distance remains.** Rotations obey $R(\alpha)^\top R(\beta)=R(\beta-\alpha)$, so

$$
\big(R(m\theta)q\big)^\top\big(R(n\theta)k\big)=q^\top R\big((n-m)\theta\big)k
$$

$m$ and $n$ appear only as $n-m$. And because turning doesn't change length, nothing else is disturbed.

**The speeds.** For $d=128$ there are 64 pairs. The first makes a full turn every $2\pi\approx6.3$ places. The last has $\theta_{63}=10000^{-126/128}=1.15\times10^{-4}$ and needs about 54,000 places for one turn.

**Interpolation.** To stretch from $L$ to $L'$, use place $m\,L/L'$. Every angle then stays within the range seen in training. The price: neighbours that were one full step apart are now only $L/L'$ apart, and the fast pairs lose exactness. That is what YaRN repairs.

**ALiBi** has no rotation: $\text{score}_{ij}=q_i^\top k_j-m_h\,(i-j)$, with a fixed slope $m_h$ for each head.
# wrong
> With RoPE a model can read text of any length.

The formula accepts any place, but the model has never practised at those distances. Quality falls soon after the trained length unless the angles are rescaled and the model trains on long texts.
