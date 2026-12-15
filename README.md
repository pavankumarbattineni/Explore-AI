# Explore-AI
Explore AI is a comprehensive journey through the entire evolution of Artificial Intelligence, from its origins and foundational concepts to modern and future AI technologies. Explore how AI evolved, understand the science behind it, master its techniques and frameworks, and discover the innovations shaping the future of intelligence.


## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000/explore
```

| Command | What it does |
|---|---|
| `npm run build` | Checks the content, then builds for production |
| `npm run check` | Compiles the topics and checks every link, formula, logo and lab |
| `npm run typecheck` / `npm run lint` | TypeScript and ESLint |

## Where things are

- `content/explore/topics/*.md`: the topics, each with the parts `# plain`, `# how`, `# maths` and `# wrong`
- `content/explore/data/*.json`: tools, models, papers, timeline, glossary and news
- `public/explore/logos/`: logos, which belong to their owners and appear only to identify them
- `src/components/explore/`: the interface, with the interactive labs in `labs/`
- `scripts/`: the content compiler and its checks

The topic texts are drafted with AI. A topic keeps that note on its page until a person has reviewed it.

## Deploy on Vercel

Import the repository and keep the default Next.js settings. `ABYSS_URL` is optional: the address that "Abyss" in the top bar leads to (default `https://abyss-fleet.vercel.app`).

The site lives under `/explore`, and its scripts and styles under `/explore-static`, so that [Abyss](https://github.com/pavankumarbattineni/Abyss) can serve it at its own address. `/` leads to `/explore`.
