# plain
Ask one person to guess the weight of a cow and they may be far off. Ask eight hundred people and take the average, and the answer is often remarkably close. Each person is wrong in a different direction, so the errors cancel.

A **decision tree** is one of those guessers. It asks simple questions, "is the income above 40,000?", "is the customer new?", and ends in an answer. One tree is easy to read and easily fooled by chance.

Tree **ensembles** use hundreds of them. There are two ways to do it. Let many trees vote independently, or let each new tree concentrate on what the earlier ones got wrong.

For data in rows and columns, the kind in every company's database, this has been the method to beat for twenty years. Only lately has it met serious rivals.
# how
A single tree splits the data again and again, choosing the question that separates the answers best. Grown to the end, it memorises the training set. Ensembles fix that in two different ways.

| | **Random forest** | **Gradient boosting** |
|---|---|---|
| Trees are built | Independently, in parallel | One after another |
| Each tree learns | The target, from a random sample | The errors left by the rest |
| Mainly lowers | Variance | Bias |
| More trees | Never hurt, then stop helping | Eventually overfit |
| Effort to tune | Little | More, and it pays |

### The techniques
- **Bagging.** Each tree gets a random sample of rows, drawn with replacement.
- **Random subspaces.** At each split, only some columns may be considered. Without this, every tree would pick the same strong column and the votes would not be independent[^10.1023/A:1010933404324].
- **Extra trees.** Even the split points are random.
- **AdaBoost**, the first popular boosting method, gives more weight to misjudged examples.
- **Gradient boosting** fits each tree to the gradient of the loss[^10.1214/aos/1013203451], so it works for any loss you can differentiate.
- **Stacking.** Another model learns how to combine several different ones.

### The libraries
- [XGBoost](tool:xgboost) added second-order steps and penalties on tree size[^1603.02754].
- [LightGBM](tool:lightgbm) groups values into bins and grows the most useful leaf first, which makes it very fast.
- [CatBoost](tool:catboost) handles categories without preparation and guards against a subtle leak in how they are encoded.

### Settings that matter
Start with a learning rate of about 0.05 and let **early stopping** on a validation set choose the number of trees. Then try depth (4 to 8), rows and columns per tree, and the minimum size of a leaf.

### Where trees stop
They can't predict beyond the range they have seen: a forest trained on prices up to 100 will never say 120. Raw images, sound and text belong to neural networks.

And for small and medium tables, [pretrained tabular models](topic:tabular-time-series) have caught up or gone past. In the first edition of TabArena, a public comparison, they led on small tables, while boosted trees stayed strong contenders overall[^2506.16791]. The makers of newer ones claim the lead on large tables as well[^2605.13986]. Trees keep their advantages in speed, cost and plain tools, so try both.
# maths
**Why averaging helps.** Take $n$ trees, each with variance $\sigma^2$ and correlation $\rho$ with the others. The average has variance

$$
\rho\,\sigma^2+\frac{1-\rho}{n}\,\sigma^2
$$

More trees shrink the second part to nothing. The first stays. That is why forests work so hard to make trees *different*. With $\rho=0.3$ and 100 trees, variance falls to $0.307\,\sigma^2$, and no number of trees gets below $0.3\,\sigma^2$.

**Boosting as gradient descent.** Build the prediction step by step:

$$
F_m(x)=F_{m-1}(x)+\eta\,h_m(x)
$$

Tree $h_m$ is fitted to the negative gradient of the loss at the current predictions. For squared error $\frac12(y-F)^2$ that gradient is $y-F$, simply the remaining error. The learning rate $\eta$ keeps each step small.

**Where to split in XGBoost.** Let $G$ and $H$ be the sums of first and second derivatives in a node. Splitting it into left and right gains

$$
\frac12\left[\frac{G_L^2}{H_L+\lambda}+\frac{G_R^2}{H_R+\lambda}-\frac{(G_L+G_R)^2}{H_L+H_R+\lambda}\right]-\gamma
$$

$\lambda$ calms small leaves and $\gamma$ is the price of one more leaf. If the gain is negative, the branch is cut.
# wrong
> Deep learning beats everything now.

Not on ordinary business tables. Boosted trees remain hard to beat there, train in minutes and run on a laptop. Pretrained tabular models have changed the picture, above all for small tables, but which one wins depends on the data. Test both on yours.
