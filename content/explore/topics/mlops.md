# plain
A garden is at its most beautiful on the day you finish it. Then you stop, and slowly it goes wild.

A machine-learning model is the same. On the day it goes live, it fits the world it learned from. But the world moves on. Customers buy differently, prices rise, a new product appears. The model notices nothing. It goes on predicting, with the same confidence, worse every month.

**MLOps** is the gardening. It makes sure you can train a model again exactly as it was. That you know which version is running right now. That someone notices when it gets worse. And that a new one can be put in place without drama.

Studies and experience agree: building the model is the smaller part of the work. The larger part comes after it.
# how
```steps
Data: Collect, check, and store every version.
Features: Calculate the inputs, the same for training and use.
Train: Automatic and repeatable, with all settings recorded.
Check: Against the current model, on fresh data and for important groups.
Register: Give it a number, describe it, approve it.
Deploy: For some, then for everybody.
Watch: Inputs, predictions, real outcomes.
Renew: When it gets worse, go back to the beginning.
```

An overview of the roles, principles and components is given in a paper from 2022[^2205.02302].

### The building blocks
| Block | Purpose | Tools |
|---|---|---|
| **Pipelines** | Steps in order, repeatable | [Airflow](tool:airflow), [Dagster](tool:dagster), [Prefect](tool:prefect), [Kubeflow](tool:kubeflow), [Metaflow](tool:metaflow), [ZenML](tool:zenml) |
| **Tracking experiments** | Which settings gave which result? | [MLflow](tool:mlflow), [Weights & Biases](tool:weights-and-biases), [ClearML](tool:clearml), [Comet](tool:comet) |
| **Versions of data** | Go back to the state of March | [DVC](tool:dvc), [lakeFS](tool:lakefs) |
| **Checking data** | Missing values, strange figures | [Great Expectations](tool:great-expectations) |
| **Feature store** | The same inputs everywhere | [Feast](tool:feast) |
| **Model registry** | What is approved, what is running? | [MLflow](tool:mlflow) |
| **Serving** | As a service, on a timetable or on the device | [BentoML](tool:bentoml), [KServe](tool:kserve) |
| **Watching** | Drift and quality | [Evidently](tool:evidently) |
| **All from one supplier** | | [SageMaker](tool:sagemaker), [Databricks](tool:databricks), [Gemini Agent Platform](tool:gemini-agent-platform) |

**Keep your records portable.** Experiment tracking is a service that can close: neptune.ai's stopped in March 2026, and Weights & Biases moved into CoreWeave Forge in September. Export settings, results and models regularly in an open format.

### When the world changes
| Kind | What changes | Example |
|---|---|---|
| **Data drift** | The inputs | Suddenly many young customers |
| **Concept drift** | The relationship | "Works from home" used to mean something different for a loan |
| **Label drift** | How often something occurs | More fraud before the holidays |
| **Broken data** | A field is empty or in another unit | Euros became cents |

The last is common and the easiest to prevent.

### Levels of maturity
0. By hand, from a notebook. 1. Training runs automatically. 2. Tests and release run automatically too. Most teams do well with level 1. Not every model needs level 2.

### Handing over safely
A new model shouldn't take over in one go. In **shadow mode** it predicts alongside the old one, and nobody sees its answers. As a **canary** it gets a small share of the cases. With **champion and challenger** both run for longer on real cases, and the better one stays. The old one remains ready, so that you can go back within minutes.

### Typical traps
**Training and use calculate differently.** The same feature, programmed twice, with a small difference. **Feedback loops:** a model that decides who gets a loan only sees repayments from those it approved. **Nobody responsible** once the project is over.
# maths
**Measuring drift.** The *population stability index* compares the shares in intervals, then $e_i$ and now $a_i$:

$$
\text{PSI}=\sum_i(a_i-e_i)\ln\frac{a_i}{e_i}
$$

| Age | Before | Now | Contribution |
|---|---|---|---|
| under 30 | 0.50 | 0.30 | 0.102 |
| 30 to 50 | 0.30 | 0.30 | 0 |
| over 50 | 0.20 | 0.40 | 0.139 |

Total $0.24$. Rule of thumb: below 0.1 quiet, 0.1 to 0.2 take a look, above that a notable change. Every contribution is positive, because both factors always have the same sign.

**How often to retrain?** Let quality fall by $\ell$ per month in terms of money, and a training cost $C$. Over an interval $T$ the average loss is $\ell T/2$ per month, plus $C/T$:

$$
T^*=\sqrt{\frac{2C}\ell}
$$

With $C=2{,}000$ and $\ell=1{,}000$ per month and month: 2 months.

**When does the outcome arrive?** With loans you learn the truth after a year. Until then you can only watch *inputs and predictions*. If the average predicted risk rises from 4% to 7%, either the customers have changed or something is broken. Both are worth a look.
# wrong
> When it's deployed, it's finished.

Then the longer part begins. A model without care gets worse, and silently: it returns numbers as before, they're just wrong more often.
