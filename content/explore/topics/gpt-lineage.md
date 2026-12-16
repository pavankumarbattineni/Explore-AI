# plain
One question, asked again and again with more text and a bigger network: *what is the next word?* That is the whole plan behind GPT.

The first version, in 2018, showed that such training was a good preparation for other tasks. The second wrote paragraphs so convincing that its makers hesitated to release it. The third, a hundred times larger, did something nobody had trained it to do. Show it three examples of a task in the prompt and it carried on with the fourth.

Then people taught it to follow instructions and to be polite, and put it behind a simple chat window. In November 2022 that became ChatGPT, and the world noticed.

Later versions could see, hear and speak, and learned to think things over before answering. The underlying question never changed.
# how
| Model | Year | What it showed |
|---|---|---|
| [GPT-1](model:gpt-1) | 2018 | Read first, then fine-tune for each task[^radford2018-gpt1] |
| [GPT-2](model:gpt-2) | 2019 | Some tasks need no fine-tuning at all[^radford2019-gpt2] |
| [GPT-3](model:gpt-3) | 2020 | [Examples in the prompt](topic:in-context-learning) are enough[^2005.14165] |
| [InstructGPT](model:instructgpt) | 2022 | [Human feedback](topic:rlhf) makes a smaller model more useful than a huge raw one |
| ChatGPT | Nov 2022 | The same in a chat window, open to everyone |
| [GPT-4](model:gpt-4) | 2023 | Reads images, passes professional exams[^2303.08774] |
| [GPT-4o](model:gpt-4o) | 2024 | Text, sound and pictures in one network |
| [o1](model:o1) | 2024 | Trained to [reason at length](topic:reasoning-models) |
| [GPT-5](model:gpt-5) | 2025 | Quick and careful thinking in one system |
| [GPT-6 Astra](model:gpt-6-astra) | Sep 2026 | Long work on a computer and in a browser; powers agents that [stay on](topic:personal-agents) |
| [GPT-6.3 Astra](model:gpt-6.3-astra) | Dec 2026 | Perceives movement and sound directly |

### The ideas, in order
- **Decoder only.** One stack that can only look back. Simple, and easy to enlarge.
- **Scale.** 117 million parameters, then 1.5 billion, then 175 billion. See [scaling laws](topic:scaling-laws).
- **Prompting in place of training.** One model, many tasks.
- **Alignment.** [Instructions](topic:supervised-fine-tuning) and preferences turn a text predictor into an assistant.
- **Tools.** The model can call programs, search and run code.
- **Thinking time.** A second way to get better answers, besides size.

### Not alone
Google's PaLM[^2204.02311] and DeepMind's Gopher[^2112.11446] followed the same road at the same time, and Anthropic's Claude and Google's Gemini became equal rivals. Nearly every [open-weight model](topic:open-weight-movement) uses the decoder-only design as well.

### What isn't known
OpenAI described GPT-1 to GPT-3 in detail. Since GPT-4 it publishes neither sizes nor training data. The numbers that circulate are estimates. OpenAI did release the weights of a language model again in 2025, for the first time since GPT-2, with [gpt-oss](model:gpt-oss).
# maths
**The objective**, unchanged since 2018:

$$
L=-\frac1T\sum_{t=1}^{T}\log P_\theta(x_t|x_{<t})
$$

**Where 175 billion comes from.** GPT-3 has $L=96$ layers and width $d=12{,}288$. Attention holds four matrices of size $d^2$ and the feed-forward part eight:

$$
12\,L\,d^2=12\cdot96\cdot12{,}288^2\approx1.74\times10^{11}
$$

Vocabulary and position tables add the rest.

**The growth.**

```bars
title: Parameters, in billions
GPT-1 (2018): 0.117
GPT-2 (2019): 1.5
GPT-3 (2020): 175
```

That is a factor of about 1,500 in two years. Later progress came as much from more data per parameter, [mixture of experts](topic:mixture-of-experts) and better training after the reading phase as from sheer size.

**Was GPT-3 the right size?** It read about 300 billion tokens, $1.7$ per parameter. The [Chinchilla](model:chinchilla) study of 2022 recommended about 20. Computing grows with parameters times tokens. So the same budget would have paid for a model of about 50 billion parameters, less than a third of the size, reading about a trillion tokens: $175\cdot0.3\approx51\cdot1.03$. By that measure it would have been the better one.
# wrong
> ChatGPT was a completely new kind of model.

The model was close to InstructGPT, which had been available for months. New were the chat window, the free access and the polish. That turned out to matter more than another jump in size.
