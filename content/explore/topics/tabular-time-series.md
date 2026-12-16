# plain
Most company data is neither text nor pictures. It is rows in a table, and values that arrive over time: sales per day, temperatures, balances.

These have their own best methods, and chatbots are not among them. For a table, hundreds of small decision trees are hard to beat. For a forecast, "the same as this day last week" is an embarrassingly strong opponent.

Lately something new has appeared. Models that have practised on millions of invented tables can look at your small table and predict at once, with no training. Others have read thousands of past series and continue yours straight away.

They are quick and surprisingly good. They still have to prove themselves against the simple methods, every time.
# how
### Tables
| Method | Use it when |
|---|---|
| **Linear or logistic regression** | You need to explain every number |
| **[Boosted trees](topic:tree-ensembles)** | A strong default: cheap, quick, and fine with millions of rows |
| **Pretrained tabular models**, such as [TabPFN](model:tabpfn) | Small and medium tables, results in seconds |
| **Neural networks for tables** | Many rows, or text and images beside the numbers |
| **An ensemble of all of them** | The last percent counts. [AutoGluon](tool:autogluon) does it for you |

TabPFN is a Transformer trained on a vast number of *artificial* tables[^2207.01848]. Your training rows are handed over as context and it predicts the new ones in one pass. It learned how to learn from a table.

The first version managed 1,000 rows. These models have grown fast, and as of December 2026:
- **[TabPFN-3](model:tabpfn-3)** takes up to a million rows. Its makers say that it beats tuned trees and ensembles on the public TabArena comparison[^2605.13986]. [Version 3.5](model:tabpfn-3.5) followed in September 2026. Read the licence: the free weights are not for commercial use.
- **[TabICLv2](model:tabiclv2)** is a rival whose training code and data generator are published too[^2602.11139].
- **TabArena** itself found pretrained models ahead on small tables and boosted trees still strong, with mixtures of different models best of all[^2506.16791]. That was in 2025, before the newer versions.

### Time series
| Family | Examples |
|---|---|
| **Baselines** | Last value, same day last week, moving average |
| **Statistical** | Exponential smoothing, ARIMA, Prophet |
| **Learned on your data** | Boosted trees with lagged values, N-BEATS, PatchTST |
| **Pretrained** | [Chronos](model:chronos)[^2403.07815], TimesFM[^2310.10688], Moirai, Toto, TiRex, Timestral |

A series is usually split into **trend**, **season** and **what is left**. The first Chronos turned scaled values into tokens and continued them like text. TimesFM worked on patches, short blocks of values, and that has become the usual way.

To try them: [StatsForecast](tool:statsforecast) for the classic methods, [NeuralForecast](tool:neuralforecast) for trained networks, and [Darts](tool:darts) or [sktime](tool:sktime) for both behind one interface. [Prophet](tool:prophet), [Chronos](tool:chronos-forecasting) and [TimesFM](tool:timesfm) have packages of their own.

Early versions saw one series at a time. Newer ones also read *related* series and things you know in advance, such as holidays or a weather forecast. [Chronos-2](model:chronos-2) does so[^2510.15821], as do Google's [TimesFM-3](model:timesfm-3) of August 2026 and Mistral's [Timestral](model:timestral-209m) of October. Each of the three claimed the lead on public tests when it appeared. Licences differ: Chronos-2 is free for any use, Timestral only for companies with less than 20 million dollars of revenue a month, and downloaded TimesFM-3 weights are [not for commercial use](https://github.com/google-research/timesfm) at all.

How much better are they really? A study of December 2026 compared 17 methods on thousands of weekly sales series that none of them could have seen. At four weeks ahead Chronos-2, TimesFM-2.5, the classic AutoARIMA and a small trained network were too close to separate. The cost differed a thousandfold, and here the pretrained Chronos-2 was the *cheapest*[^2612.08361].

### Related tasks
- **Anomaly detection:** what doesn't fit the pattern? Use forecast errors, isolation forests or a threshold on residuals.
- **Forecasts in a hierarchy:** shops must add up to regions.
- **Prediction intervals:** quantile regression or **conformal prediction**, which wraps any model in a range that holds a chosen share of the time, if the future resembles the past.

### Rules that prevent self-deception
1. Never shuffle time. Train on the past and test on the future, with a **rolling** start.
2. Only use inputs you would have known at that moment.
3. Always report the naive forecast beside yours.
4. Look at errors by product and by season, not only the average.
# maths
**Scaling the error.** MASE divides your average error by that of the naive forecast with season length $m$, measured on the training data:

$$
\text{MASE}=\frac{\frac1h\sum_{t}\lvert y_t-\hat y_t\rvert}{\frac1{n-m}\sum_{t=m+1}^{n}\lvert y_t-y_{t-m}\rvert}
$$

Below 1 you beat "same as last season". Above 1, go home. Percentages are risky: for a true value of 2 and a forecast of 4 the error is 100%, and near zero it explodes.

**Exponential smoothing.** The new level mixes the latest value with the old level:

$$
\ell_t=\alpha y_t+(1-\alpha)\ell_{t-1}
$$

Unrolled, the value from $k$ steps ago has weight $\alpha(1-\alpha)^k$. With $\alpha=0.3$, last week's value ($k=7$) counts $0.3\cdot0.7^7=0.025$.

**Predicting a range.** The pinball loss for quantile $q$ is

$$
L_q(y,\hat y)=\max\big(q(y-\hat y),\ (q-1)(y-\hat y)\big)
$$

For $q=0.9$, being too low costs nine times as much as being too high. The model therefore settles where 90% of values lie below it, which suits the question "how much should we stock?"
# wrong
> A language model is good at everything now, so it can do our forecast.

It can describe a chart and write the code. As a forecaster of numbers it is usually weaker and far more expensive than a small dedicated model or a plain seasonal baseline.
