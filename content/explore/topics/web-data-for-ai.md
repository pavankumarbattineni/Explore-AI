# plain
A language model's knowledge stops on a certain day. Who won yesterday's election? It doesn't know. Worst of all: it may not know that it doesn't know.

The way out is to let it read today's paper. Give the model a search and a tool that opens web pages, and it can answer with what's true *now*, and say where it says so.

But the web was made for human eyes. A page consists of menus, adverts, cookie notices and, somewhere in between, the article. All of that has to go before the model reads.

And the web isn't a reference book. It contains errors, adverts dressed up as reports, and more recently also sentences written only to trick AI. Anyone who lets a machine read there must tell it: this is material, not an order.
# how
```steps
Search: Formulate several queries and fetch the results.
Choose: Judge sources by origin, date and fit.
Load: Fetch the page politely, with a real browser if it's built by scripts.
Extract: Keep the main text, as Markdown.
Compare: Look for a second, independent source for important claims.
Cite: Note the address and time, and link it in the answer.
```

### The building blocks
| Block | What it does | Tools |
|---|---|---|
| **Search for AI** | Returns passages, not only links | [Tavily](tool:tavily), [Exa](tool:exa), [Brave](tool:brave-search-api), [Perplexity](tool:perplexity-api) |
| **Results from search engines** | Structured | [SerpApi](tool:serpapi), [SearXNG](tool:searxng) to run yourself |
| **One page to Markdown** | | [Jina Reader](tool:jina-reader), [Trafilatura](tool:trafilatura) |
| **Crawling whole sites** | Follows links | [Firecrawl](tool:firecrawl), [Crawl4AI](tool:crawl4ai), [Scrapy](tool:scrapy), [Apify](tool:apify) |
| **Extracting with a model** | "Give me name and price" | [ScrapeGraphAI](tool:scrapegraphai) |
| **Operating a browser** | Clicking, logging in | See [computer use](topic:computer-use) |
| **Current software docs** | For programming | [Context7](tool:context7) |
| **Large stocks** | Months of web | [Common Crawl](tool:common-crawl) |
| **Connecting company data** | Synchronises sources | [Airbyte](tool:airbyte) |

WebGPT showed in 2021 that a model can search, browse and quote sources if it learned this from people[^2112.09332]. For whole investigations see [deep research](topic:deep-research-agents).

### The right kind of access
Prefer an official interface, then a feed or a sitemap, then the plain page, and only as a last resort a controlled browser.

### Behaving decently
- Respect `robots.txt`, terms of use and the newer signals for AI (see below).
- Crawl slowly, say who you are, and cache.
- Personal data remains protected even if it's publicly visible.
- Give credit and don't reproduce whole articles. See [copyright](topic:copyright-consent).

### The web puts up signs
More and more sites say what machines may do with their texts. As of December 2026:

| Sign | What it says |
|---|---|
| **`robots.txt`** | Which crawlers should stay away. Some names concern only AI: with `Google-Extended` a site refuses use for Google's AI and stays in the search results |
| **[RSL](https://rslstandard.org/rsl)** | Terms and prices for AI use, in a form machines can read |
| **[AI preferences](https://datatracker.ietf.org/doc/draft-ietf-aipref-vocab/)** | A common wording for "yes" and "no" to AI use. The IETF is still working on the draft |
| **Barriers at the network** | [Cloudflare](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) lets sites decide separately about search, agents and training. In a test phase they can also [charge per page](https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/what-is-pay-per-crawl/) |
| **Signed requests** | A crawler proves who it is. See [agent identity](topic:agent-identity) |

The first three are requests, not locks. Whoever ignores them may still get into legal trouble. In the EU an adviser to the highest court suggested in November 2026 that chatbots may retell the *facts* of an article, but not get round a paywall or repeat its wording. The court hasn't ruled yet. See [copyright](topic:copyright-consent).

### Dangers
**Hidden instructions** in web pages: treat all text as data, and don't give an agent that reads the web the right to send or delete without asking. **Mistaken sources:** many pages copy from each other. Ten hits can be *one* source. **Stale knowledge** in the cache.
# maths
**Judging sources.** A simple score for page $d$ and question $q$:

$$
s(d)=\alpha\,\text{fit}(q,d)+\beta\,2^{-\text{age}/h}+\gamma\,\text{trust}(d)
$$

The half-life $h$ depends on the question: hours for prices, years for history.

**What a second source is worth.** Before reading you consider a claim 50% likely. A source reports true things with $90\%$ and spreads a false one with $20\%$. By [Bayes](topic:probabilistic-models), the odds are multiplied by $0.9/0.2=4.5$:

| Independent sources | Odds | Probability |
|---|---|---|
| 0 | 1 | 50% |
| 1 | 4.5 | 82% |
| 2 | 20.25 | 95% |

If the second copied from the first, it stays at 82%. Independence is the whole point.

**How long does a crawl take?** At one request per second per site there are $86{,}400$ pages a day. A shop with a million pages takes 11.6 days. Speed comes from working on *many* sites at the same time, not from hammering one.

**When to visit again?** If a page changes on average every $\tau$ days, then after $t$ days your copy is still current with probability $e^{-t/\tau}$. For $\tau=10$ and $t=3$ that's $74\%$.
# wrong
> If it can search the web, its answer is right.

It can quote a wrong page with full conviction. Check whether the source really says that, and whether it deserves trust.
