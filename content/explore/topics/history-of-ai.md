# plain
AI did not begin with [ChatGPT](tool:chatgpt). The first mathematical model of a neuron is from 1943. In 1950 Alan Turing asked whether a machine could pass for a person in a written conversation. And the name "artificial intelligence" comes from the proposal for a summer workshop held in 1956.

The story has a rhythm. Someone shows a striking result. Money and promises pour in. The results stop short of the promises, and the money leaves. Researchers call these cold periods **winters**. There were two, in the 1970s and around 1990.

What ended the pattern, at least for now, was not one brilliant idea. Most of the ideas in today's models are old. What changed was the amount of data and the speed of computers. In 2012 a neural network trained on two graphics cards beat everything else at recognising pictures, and the field changed direction within a few years.

In 2017 came the [Transformer](topic:transformer), in 2020 a model so large that it could do tasks nobody had trained it for, and in November 2022 a chat window that anyone could use.
# how
```figure
eras
```

### Symbols first
Early researchers wrote knowledge down as rules. [ELIZA](model:eliza) imitated a therapist in 1966 by turning sentences around, and people confided in it. In the 1980s, expert systems gave advice in medicine and industry. They were useful in small areas and broke outside them, because rules had to be collected by hand.

### Statistics takes over
From the 1990s, systems learned from examples. Support vector machines, random forests and boosting won on most problems, and their descendants such as [XGBoost](tool:xgboost) still do for tables of business data. Neural networks survived in a few places: reading cheques, recognising speech.

### The deep learning turn
[AlexNet](model:alexnet) (2012) combined a large labelled data set, graphics cards and depth. Word vectors, image generation and game playing followed. [AlphaGo](model:alphago) beat one of the best Go players in 2016.

### Language and scale
The Transformer removed the reading-in-order bottleneck. [BERT](model:bert) and [GPT-1](model:gpt-1) showed that one pretrained model could serve many tasks. [GPT-3](model:gpt-3) showed that size alone brought new abilities, and scaling laws made the gain predictable.

### Open weights, then reasoning
[LLaMA](model:llama-1) (2023) gave researchers strong models to work with. [Hugging Face](tool:hugging-face) became the place to share them, and labs such as [Mistral AI](model:mistral-7b), [Alibaba](model:qwen3) and [DeepSeek](model:deepseek-v3) released their own. From 2024, models learned to think before answering, and [DeepSeek-R1](model:deepseek-r1) published a recipe.

### Tools in hand
From 2023 on, models learned to [call tools](topic:tool-calling), to search and to work through long tasks as [agents](topic:agents). [Coding](topic:coding-agents) became the first large use. At the same time pictures, sound and [video](topic:video-generation) grew together with text, and [robots](topic:robotics-vla) began to use the same methods.

### The turning points
| Year | What changed |
|---|---|
| 1943, 1958 | Artificial neuron, perceptron |
| 1950 | Turing proposes the [imitation game](https://doi.org/10.1093/mind/LIX.236.433), later called the Turing test |
| 1956 | The field gets its name at Dartmouth |
| 1974, 1987 | Two "winters": promises not kept, money withdrawn |
| 1986 | [Backpropagation](topic:backpropagation) becomes widely known |
| 1997 | Deep Blue wins at chess, the [LSTM](topic:lstm-gru) is published |
| 2012 | [Deep learning](topic:cnn) wins at recognising pictures |
| 2017 | The [Transformer](topic:transformer) |
| 2020 | GPT-3 and [scaling laws](topic:scaling-laws) |
| 2022 | ChatGPT, and [pictures from text](topic:image-generation) for everyone |
| 2024 | [Reasoning models](topic:reasoning-models), two Nobel Prizes for work on AI |
| 2025 | Language models solve olympiad problems at [gold medal level](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/), agents work for hours, [open models](topic:open-weight-movement) become strong |
| 2026 | Assistants that [stay on](topic:personal-agents) and work in the background |

### The long lesson
Rich Sutton called it the *bitter lesson*: methods that make use of growing computation have, in the long run, beaten methods that build in human knowledge[^sutton2019-bitter-lesson]. Many disagree about how far it reaches. Few disagree that it describes the last decade.
# maths
Three formulas mark three turns.

**1943, the neuron.** McCulloch and Pitts: a unit fires if enough inputs are active[^10.1007/BF02478259].

$$
y=\mathbf{1}\Big[\sum_i w_ix_i\ge\theta\Big]
$$

With weights $1,1$ and $\theta=2$ it computes AND; with $\theta=1$, OR. No single unit of this kind computes XOR. Adding the four conditions shows why: $0<\theta$, $w_1\ge\theta$, $w_2\ge\theta$ and $w_1+w_2<\theta$ would give $2\theta\le w_1+w_2<\theta$, which is impossible for $\theta>0$. This limit, stressed by Minsky and Papert in 1969, cooled interest in neural networks.

**1986, the way out.** With smooth units in several layers, the chain rule assigns blame to each weight:

$$
\frac{\partial L}{\partial w}=\frac{\partial L}{\partial y}\cdot\frac{\partial y}{\partial h}\cdot\frac{\partial h}{\partial w}
$$

Two layers are enough for XOR, and the same rule trains networks with billions of weights.

**2020, the curve.** Scaling laws describe how the loss falls with the size $N$ of the model:

$$
L(N)\approx\left(\frac{N_c}{N}\right)^{\alpha}
$$

On log paper this is a straight line. It let laboratories estimate the result of a very expensive run from many cheap ones.
# wrong
> Progress was steady, and then it sped up.

It came in jumps with long pauses between. Backpropagation was well known for a quarter of a century before data and hardware let it show what it could do.
