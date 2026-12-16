# plain
"Which shops sold less this month than last month?" You know what you want to know. The answer is in the database. Only between you and it stands a language you may not speak: SQL.

**Text to SQL** translates. You ask in plain words, the model writes the query, the database answers.

With a small, tidy database it works surprisingly well. In real companies things look different: 900 tables, columns called `amt_2_net_adj`, and three departments with three opinions about what an "active customer" is. The model can't guess that. Someone must have written it down.

The really dangerous mistake isn't the error message. It's the query that runs without a hitch and answers a *different* question from the one you asked. The number on the screen looks just as trustworthy as the right one.
# how
```steps
Understand: Clarify the question, ask back if a term is ambiguous.
Find tables: Search for the fitting tables and columns, and show only these.
Add knowledge: Definitions, sample values, similar solved questions.
Write: Generate the query, perhaps several.
Check: Syntax, permissions, cost, and only read access.
Run: Feed errors back and have them repaired.
Show: Result, query and assumptions together.
```

### The techniques
| Technique | Idea |
|---|---|
| **Schema linking** | "Turnover" belongs to `orders.net_amount` |
| **Example questions** | Search for similar ones with checked SQL and show them |
| **Sample values** | Is it "Germany", "DE" or "GER"? |
| **In parts** | First the plan, then subqueries |
| **Self-correction** | Read the error message and fix it |
| **Voting** | Write several queries, choose the most common *result* |
| **Semantic layer** | Define terms such as "active customer" once. The model chooses a definition and doesn't invent any |
| **Forced grammar** | Only [valid SQL](topic:structured-outputs) |
| **As an agent** | Look around in the database step by step |

### How well does it work?
| Test | Character |
|---|---|
| **Spider** (2018) | Small, clean databases[^1809.08887] |
| **BIRD** (2023) | Larger, with dirty values and needed background knowledge[^2305.03111] |
| **Spider 2.0** (2024) | Real company systems with hundreds to thousands of columns and long queries[^2411.07763] |

On the first, good systems solve nearly everything. On the last, success was far lower when it appeared. By December 2026 the best entry on [its list](https://spider2-sql.github.io/) reaches 97% in one of three variants.

But look twice. Experts checked samples in January 2026 and found mistakes in about half of the tasks examined from BIRD and in over 60% of those from Spider 2.0: wrong model answers or ambiguous questions. After corrections, systems moved up or down by as many as nine places[^2601.08778]. The makers of BIRD have since [repaired part of their test](https://bird-bench.github.io/). So judge offers by *your own* database.

### Beyond SQL: data agents
Many jobs need more: load, clean, calculate in Python, draw a chart, write two sentences about it. Such agents work in a [sandbox](topic:agent-sandboxes), step by step, and look at intermediate results.

### Safety
A database user with read rights only, limited to permitted tables. Row-level security for each person. Limits on time and cost. No sensitive columns in the prompt. And never pass questions on unchecked as SQL.

### Tools
[WrenAI](tool:wrenai) is open. [Snowflake Cortex](tool:snowflake-cortex) and [Databricks](tool:databricks) have it built in. [dbt](tool:dbt) is for definitions, and [DuckDB](tool:duckdb) for trying things out locally.
# maths
**Right or wrong?** People compare not the text but the result, *execution accuracy*:

$$
\text{EX}=\frac1n\sum_{i=1}^{n}\mathbb 1\big[\,\text{Result}(\hat s_i)=\text{Result}(s_i)\,\big]
$$

Two different queries may give the same result by coincidence. So check on several versions of the database.

**The most common silent error: multiplied rows.** Order 1 has the value 100 and *two* parcels. Order 2 has the value 50 and one parcel. If you join orders with parcels and add up the value:

$$
100+100+50=250\quad\text{in place of }150
$$

The query runs, the number looks plausible and is 67% too high. Protection: combine parcels per order first, or check whether the number of rows grew when joining.

**Choosing by result.** Write $k$ queries and choose the result that occurs most often. If each is right with $70\%$ and wrong ones scatter over different results, then of 5 at least 3 are right with

$$
\sum_{k=3}^{5}\binom5k0.7^k0.3^{5-k}=84\%
$$

**Why showing everything doesn't work.** 900 tables with 40 columns of 10 tokens are 360,000 tokens. Choosing 8 tables leaves 3,200. If one of 4 needed tables is missing from the selection, though, no model can write the right query. So the selection needs high *recall*.
# wrong
> It ran, so it's right.

The worst errors run perfectly. Compare with known totals, have the query shown to you, and let someone check the definitions.
