# plain
A protein is a long chain that crumples up by itself within a fraction of a second, always into the same shape. This shape decides what it does in the body. Finding out one such shape in the laboratory often took years.

For fifty years people had been looking for a way to calculate it. In 2020 a program solved the problem well enough to astonish the experts. Today you can look up the predicted shapes of over 200 million proteins, free of charge. In 2024 there was a Nobel Prize for it.

That's the most famous example, not the only one. AI predicts the weather in minutes, for which supercomputers needed hours. It proposes new materials and reads genes like texts.

It doesn't replace research. It answers the question "What should we try *first*?" Whether it's true is still decided by the experiment.
# how
### Three ways AI helps
| Way | Question | Examples |
|---|---|---|
| **Predicting** | What will happen, what does it look like? | Protein folding, weather |
| **Searching and designing** | Which of a billion candidates are worth it? | Medicines, batteries, proteins |
| **Working along** | Read literature, write programs, plan experiments | Research agents |

### Where it stands
| Field | Systems |
|---|---|
| **Proteins** | [AlphaFold 2](model:alphafold-2)[^10.1038/s41586-021-03819-2], [AlphaFold 3](model:alphafold-3) also with DNA and small molecules[^10.1038/s41586-024-07487-w] |
| **The language of life** | [ESM-2](model:esm-2) for proteins, [Evo 2](model:evo-2) for DNA: [language models](topic:gpt-lineage) over 20 or 4 letters |
| **Weather** | [GraphCast](model:graphcast)[^2212.12794], GenCast with probabilities[^2312.15796] |
| **Materials** | Proposing stable crystals, then synthesising them |
| **Physics** | Keeping plasma in fusion reactors in shape, finding particles |
| **Astronomy** | Planets, galaxies, gravitational waves |
| **Medicine** | Reading scans, selecting trial participants |
| **[Mathematics](topic:ai-for-maths)** | Proofs and better algorithms |

### The techniques
**[Graph networks](topic:graph-neural-networks)** for molecules and weather grids. **[Diffusion](topic:diffusion)** for shapes. **Built-in symmetry:** a molecule stays the same when you turn it. **Physics in the loss:** a solution that violates an equation is punished. **Fast substitutes** for slow simulations. **Active learning:** which experiment teaches me the most?

### The cycle of discovery
```steps
Ask: A question that can be tested.
Propose: The model ranks thousands of candidates.
Choose: Take promising ones and a few uncertain ones.
Test: Measure in the laboratory, partly by robots.
Learn: The results improve the model, the failures included.
Repeat: With a better starting position.
```

### AI as a researcher?
*The AI Scientist* automated the whole path from the idea to the finished paper for machine learning[^2408.06292]. It shows what's possible and also the weaknesses: shallow ideas, errors in the evaluation. Useful today are narrower helpers, for example [PaperQA](tool:paper-qa), which answers questions from papers with references. Examples of real new algorithms are under [self-improving agents](topic:self-improving-agents).

### What to check
Are similar cases in the training data, so that the test was too easy? Is the uncertainty stated? Compared with the best *simple* method? And has someone measured it independently?
# maths
**What a prediction saves.** Among 1,000,000 molecules, $0.1\%$ are effective. A model recognises $80\%$ of them and wrongly reports $1\%$ of the ineffective ones:

$$
\frac{0.001\cdot0.8}{0.001\cdot0.8+0.999\cdot0.01}=7.4\%
$$

93 out of 100 suggestions are wrong. That sounds bad, but it's 74 times better than chance. In place of 1,000 experiments per hit you need about 14.

**How accurate is a predicted shape?** The root mean square deviation after the best superposition:

$$
\text{RMSD}=\sqrt{\frac1n\sum_i\lVert x_i-\hat x_i\rVert^2}
$$

It reacts strongly to *one* loose end. That's why people use the GDT score: the share of atoms within 1, 2, 4 and 8 ångström, averaged. AlphaFold 2 reached a median of 92 out of 100 in the decisive competition in 2020.

**Symmetry.** For a force $F$ on a molecule with positions $x$ and any rotation $R$:

$$
F(Rx)=R\,F(x)
$$

Building this into the network means it doesn't have to see every position rotated thousands of times.

**Weather with probabilities.** 50 slightly different forecasts, 35 with rain: 70%. They're judged by whether it really rains in 70% of such cases. One single forecast, however sharp, can't say that.

**Physics in the loss:** $L=L_{\text{data}}+\lambda\lVert\mathcal D[u_\theta]\rVert^2$, where $\mathcal D[u]=0$ is the equation, for example for heat.
# wrong
> AI discovers medicines by itself.

It speeds up the first steps: finding targets and proposing molecules. After that come years of trials on people, and most candidates still fail there.
