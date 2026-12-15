# plain
Suppose a scientist announces a wonderful result but won't say how it was obtained. You may use the result. You can't check it, repeat it or learn from it. That isn't quite science.

Most AI models are like that, including most of the ones called "open". You receive the finished network, but not what it read or how it was taught. Did it see the exam questions beforehand? Nobody outside can tell.

A few groups publish everything: the text, the programs, the settings, the diary of the training, and copies saved along the way. With these, anyone can ask when exactly a skill appeared, or whether an answer was understood or memorised.

They are seldom the strongest models. They are the ones from which everybody learns how models work.
# how
### The projects
| Project | By | Special |
|---|---|---|
| [Pythia](model:pythia) | EleutherAI | Many sizes, the same text in the same order, 154 saved stages each[^2304.01373] |
| [BLOOM](model:bloom) | BigScience | 176 billion parameters, 46 human languages, over a thousand volunteers[^2211.05100] |
| [OLMo](model:olmo) | Ai2 | Data, code, logs and stages[^2402.00838] |
| [OLMo 3](model:olmo-3) | Ai2 | The same for a *reasoning* model, 7 and 32 billion[^2512.13961] |
| SmolLM, Apertus | Hugging Face; Swiss universities | Small models; careful data rights and many languages |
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

### Why it is rare
Text is often protected by copyright, the files are huge, competitors are watching, and careful documentation is hard work. Publishing the data also invites lawsuits. See [copyright](topic:copyright-consent).
# wrong
> If the data is open, I can use it for anything.

Each source keeps its own licence, and a collection doesn't change that. Open means you can see what is in there. Whether you may use it for your purpose is a separate question.
