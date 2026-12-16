# plain
Cooking is mostly washing and chopping. Machine learning is too. People imagine clever models, but most of the time goes into getting the ingredients ready, and that is also what decides how good the meal is.

Real records are messy. One branch writes dates as day and month, another the other way round. A customer appears three times under slightly different names. A sensor was broken in March and reported zero.

Then comes the thinking part: describing the world so that a model can see what matters. A delivery date alone says little. "Days since the last order" says a lot.

And there is one trap that catches everybody once. If a hint of the answer slips into the inputs, the model looks brilliant in testing and falls apart on the first real day.
# how
```steps
Look: Plot it, count it, read fifty rows by eye.
Clean: Fix types, units, duplicates and impossible values.
Split: Set test data aside before you compute anything from the data.
Transform: Fill gaps, encode categories, scale numbers.
Create: Add features that say what you know about the problem.
Record: Save every step as code, with the version of the data.
```

### The techniques
| Task | Options |
|---|---|
| **Missing values** | Median or most common value, a value predicted from other columns, and a flag "was missing" |
| **Categories** | One-hot for a few values, target encoding for many, hashing, learned [embeddings](topic:embeddings) |
| **Scaling** | Standardise, squeeze to 0–1, robust scaling with median and quartiles |
| **Skewed numbers** | Logarithm, Box-Cox, cutting off extremes |
| **Dates** | Weekday, month, holidays, time since an event |
| **Text** | [TF-IDF](topic:classical-nlp) or embeddings |
| **Too many columns** | Filter by usefulness, remove one at a time, L1 penalties, PCA |

Trees don't care about scale. Linear models, nearest neighbours and neural networks do.

### When one class is rare
Try **class weights** first. Other choices are **undersampling** the common class, **oversampling** the rare one, or **SMOTE**, which invents points between rare neighbours[^1106.1813]. Resample only the training part. A large comparison found that such balancing helps weak models, but not strong ones such as boosted trees[^2201.08528]. Often it is enough to move the decision [threshold](topic:model-evaluation-metrics).

### Leakage: how it gets in
- A column that is filled in only *after* the outcome, such as "reason for cancellation".
- Averages or scaling computed over all the data, test rows included.
- The same patient in training and test. Split by patient, not by picture.
- Random splits of data over time.

It happens to professionals as well. A survey found leakage errors in 17 fields of science, affecting 329 papers[^2207.07048]. If a result looks too good, suspect leakage before you celebrate.

### Tools
[DuckDB](tool:duckdb) queries large files on a laptop, and [Spark](tool:spark) and [Dask](tool:dask) spread work over many machines. [Great Expectations](tool:great-expectations) tests data as you would test code, [DVC](tool:dvc) keeps versions, and [Cleanlab](tool:cleanlab) finds labels that are probably wrong.
# maths
**Standardising** gives a column mean 0 and spread 1:

$$
x'=\frac{x-\mu_{\text{train}}}{\sigma_{\text{train}}}
$$

The small print matters: $\mu$ and $\sigma$ come from the *training* part only, and are reused unchanged everywhere else.

**Target encoding without fooling yourself.** Replace a category by the average target of its rows. Rare categories would simply repeat their own answer, so pull them towards the overall average $\bar y$:

$$
\text{enc}(c)=\frac{n_c\,\bar y_c+m\,\bar y}{n_c+m}
$$

A category seen 2 times with average 1.0, when $\bar y=0.2$ and $m=10$, becomes $\frac{2+2}{12}=0.33$. Seen 1,000 times, it stays at $0.99$. Compute it on other folds than the row's own.

**What resampling does to probabilities.** Suppose you keep only a fraction $s$ of the common class. The model now overstates the rare class. With its output $p_s$, the corrected probability is

$$
p=\frac{s\,p_s}{s\,p_s+1-p_s}
$$

With $s=0.1$, a score of $0.5$ really means $0.05/0.55=0.09$. If you only need a ranking, the order is unchanged and no correction is needed.
# wrong
> Deep learning made hand-made features unnecessary.

For images, sound and text, largely yes. For tables, a few well-chosen features still beat a bigger model, because they bring in knowledge that isn't in the columns.
