<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/explore-ai-logo-dark.svg">
  <img src=".github/assets/explore-ai-logo-light.svg" alt="Explore AI" width="330">
</picture>

**How AI works, from 1943 to today.**

A journey through the whole evolution of artificial intelligence: where it came from, the science behind it,
the techniques and tools people use now, and what is coming next. Open to everyone, with no account.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**Live:** https://explore-ai-all-in-one.vercel.app/explore

</div>

---

## What is in it

- **Topics**: 200, each in plain words, then how it works, then the maths where there is something to derive.
- **Labs**: 25 small instruments that run in the browser, from a tokenizer to a network you train yourself.
- **Learning paths**: 15 ordered routes through the topics; progress stays on the reader's own device.
- **Roadmaps**: 16 AI jobs, from Agentic AI Engineer to AI Product Manager, each as one road of skills and tools in order.
- **Models**: 3,800 on record, 146 of them with a profile; compare up to four, see what each was built on, or download the list as CSV.
- **Assistants**: what ChatGPT, Claude, Gemini and five others can do, side by side, with sources.
- **Tools**: 764, from applications down to chips.
- **Papers, timeline, glossary and what's new**: 721 papers, 75 milestones, 292 terms and the latest changes.
- **Search**: everything above from one box (Ctrl K).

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
- `content/explore/data/*.json`: tools, models, assistants, papers, learning paths, roadmaps, labs, timeline, glossary and news
- `content/explore/data/catalogue.json`: every model on record, generated from Epoch AI, "Data on AI models" ([epoch.ai/data/ai-models](https://epoch.ai/data/ai-models)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), changed to merge our profiles
- `public/explore/logos/`: logos, which belong to their owners and appear only to identify them
- `src/components/explore/`: the interface, with the interactive labs in `labs/`
- `scripts/`: the content compiler and its checks

The topic texts are drafted with AI and will be checked and updated page by page.

## Deploy on Vercel

Import the repository and keep the default Next.js settings; no environment variables are needed. The site lives under `/explore`, and `/` leads there.
