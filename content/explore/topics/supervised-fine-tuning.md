# plain
After years of reading, the new employee knows a great deal but has never spoken to a customer. So you let them sit in on a few thousand good conversations. They pick up the tone, the structure and when to ask back.

That is **supervised fine-tuning**, SFT. A model that has read half the internet is shown pairs of questions and good answers, and it learns to answer like that. In a short time, a machine that continues text becomes an assistant.

You can do it too, on a much smaller scale: show a finished model 500 examples of how your company writes support replies, and it'll write in that way.

But be careful what you expect. Fine-tuning teaches *behaviour*: format, tone, a skill. It is a poor way to teach facts. For those it's better to give the model something to look up.
# how
```steps
Write down the goal: What should be different afterwards, and how will you measure it?
Collect: Real examples, expert answers, or checked answers from a stronger model.
Format: Put them into the chat template of the model.
Mask: Count the error only on the assistant's words.
Train: A small learning rate and one to three passes.
Compare: Test against the original model, on new cases and on old abilities.
```

### Kinds
| Kind | Data |
|---|---|
| **Instruction tuning** | Many tasks, phrased as instructions: FLAN[^2109.01652][^2210.11416], T0[^2110.08207] |
| **Chat tuning** | Conversations with several turns |
| **Task tuning** | One task, for example sorting invoices |
| **Tool tuning** | Examples of [tool calls](topic:tool-calling) |
| **Self-written tasks** | The model invents its own tasks and answers[^2212.10560] |
| **Reasoning tuning** | Long worked solutions |
| **Rejection sampling** | Let the model answer many times, train on the best |
| **Weighted or sequential** | First general, then special data |

### How much is needed?
LIMA reached a good conversational style with only 1,000 hand-picked examples[^2305.11206]. Large laboratories use millions. For your own narrow task, a few hundred to a few thousand *excellent* examples are a sensible start. Every wrong example is learned as faithfully as a right one.

### The chat template
Special tokens mark who is speaking: system, user, assistant, tool. If the template in use differs from the one in training, quality drops noticeably. This is among the most common mistakes.

### Who still lets you train?
As of December 2026:

| Way | State |
|---|---|
| **Open weights, yourself** | Always possible, and nobody can switch the result off. See [tools](topic:post-training-tools) |
| **Open weights, as a service** | [Tinker](tool:tinker), [Together](tool:together-ai), [Fireworks](tool:fireworks-ai) |
| **Closed models in the cloud** | Google offers it for [several Gemini models](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-supervised-tuning), Amazon for its [Nova models](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html) |
| **OpenAI** | [No new jobs](https://developers.openai.com/api/docs/deprecations) since 15 December 2026. Tuned models run only until their base model is retired |

The lesson: keep your examples. They can be used with the next model, the tuned weights can't.

### What can go wrong
- **Forgetting:** other abilities suffer. Mix in general data, use a smaller learning rate or [LoRA](topic:lora).
- **Confident inventing:** train it on answers to things it doesn't know, and it learns to [make things up](topic:hallucination).
- **Memorising:** too many passes over too little data.
- **Weaker safety:** even harmless examples can wear away its caution. Test afterwards.

### Is it the right choice?
Try a better [prompt](topic:prompt-engineering) first, then [retrieval](topic:rag), and only then training.
# maths
**Only the answers count.** With mask $m_t=1$ for tokens of the assistant and $0$ otherwise:

$$
L=-\frac{\sum_tm_t\log P_\theta(x_t\,|\,x_{<t})}{\sum_tm_t}
$$

The question is still *read*, so it influences the answer. It just isn't practised.

**Worked example.** The question has 4 tokens, the answer 3, with probabilities $0.5$, $0.8$ and $0.25$:

$$
L=-\tfrac13\big(\ln0.5+\ln0.8+\ln0.25\big)=\tfrac13(0.693+0.223+1.386)=0.768
$$

**What the mask prevents.** If the questions are long and the answers short, say 900 and 100 tokens, without a mask 90% of the training signal would go into learning to write *questions*.

**What "learning from the best" does.** Draw $n$ answers and keep the one with the highest score. The chance that at least one is right is

$$
1-(1-p)^n
$$

With $p=20\%$ and $n=8$ that is 83%. Train on those, and the model later often gives in one attempt what took it eight before.
# wrong
> To teach it our company's knowledge, we have to fine-tune.

Facts change and need a source. [Retrieval](topic:rag) supplies both. Fine-tune when *how* it answers is wrong, and retrieve when *what* it knows is missing.
