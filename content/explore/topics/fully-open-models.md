# plain
Suppose a scientist announces a wonderful result but won't say how it was obtained. You may use the result. You can't check it, repeat it or learn from it. That isn't quite science.

Most AI models are like that, including most of the ones called "open". You receive the finished network, but not what it read or how it was taught. Did it see the exam questions beforehand? Nobody outside can tell.

A few groups publish everything: the text, the programs, the settings, the diary of the training, and copies saved along the way. With these, anyone can ask when exactly a skill appeared, or whether an answer was understood or memorised.

They are seldom the strongest models, though the gap has narrowed. They are the ones from which everybody learns how models work.
# how
### The projects
| Project | By | Special |
|---|---|---|
| [Pythia](model:pythia) | EleutherAI | Many sizes, the same text in the same order, 154 saved stages each[^2304.01373] |
| [BLOOM](model:bloom) | BigScience | 176 billion parameters, 46 human languages, over a thousand volunteers[^2211.05100] |
| [OLMo](model:olmo) | Ai2 | Data, code, logs and stages[^2402.00838] |
| [OLMo 3](model:olmo-3) | Ai2 | The same for a *reasoning* model, 7 and 32 billion[^2512.13961] |
| [Olmicro](model:olmicro-2.7b) | Ai2 | November 2026: five small models, 275 million to 2.7 billion, with [checkpoints to study on modest hardware](https://allenai.org/blog/olmicro) |
| [Apertus 1.5](model:apertus-v1.5-70b) | Swiss universities | 8 and 70 billion; respects opt-outs, over 1,000 languages in training |
| [Prelude 9B](model:openeurollm-prelude-9b) | OpenEuroLLM | December 2026: first model of a European consortium of 20 partners |
| [Instella-MoE](model:instella-moe-16b) | AMD | A [mixture of experts](topic:mixture-of-experts) with every training stage published[^2609.00791] |
| [SmolLM3](model:smollm3-3b) | Hugging Face | 3 billion parameters, with the recipe |
| DCLM, FineWeb | Many groups; Hugging Face | Open [training text](topic:training-data) and the way it was filtered |

### The parts of openness
```steps
Weights: The finished network.
Use code: Programs to run and fine-tune it.
Training code: Programs and settings that made it.
Data: The text itself, or exact instructions to rebuild it.
Checkpoints: Copies saved during training.
Logs: Loss curves, failures, decisions and why they were made.
```

The **Open Source AI Definition** (2024) asks for weights, code and enough information about the data to build something equivalent. Critics wanted the data itself.

### What can only be studied here
- **Memorising.** Search the training text for a model's answer, as OLMoTrace does.
- **Contamination.** Was the [test](topic:llm-evaluation) in the lessons?
- **When skills appear**, by testing the saved stages one by one.
- **What a single document changes**, by training with and without it.
- **Bias at its source**, not only in the answers.
- **How a skill grows.** FM-Pochi-32B, built on OLMo 3.1, reached the points of a bronze medal on the 2026 mathematics olympiad, marked by a human expert. Its weights were public before the exam, so it can't have seen the problems. All its stages are open too[^2612.17241].

### Why it is rare
Text is often protected by copyright, the files are huge, competitors are watching, and careful documentation is hard work. Publishing the data also invites lawsuits. See [copyright](topic:copyright-consent).
# wrong
> If the data is open, I can use it for anything.

Each source keeps its own licence, and a collection doesn't change that. Open means you can see what is in there. Whether you may use it for your purpose is a separate question.
