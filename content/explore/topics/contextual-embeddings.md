# plain
"She sat on the bank of the river." "She put it in the bank." You never confuse the two, because you read the sentence before deciding what the word means.

Early word maps could not do that. Every word had one fixed place, whatever was around it. In 2018 that changed. A network reads the whole sentence first and only then gives each word its numbers. The same word gets a different place every time it is used.

The second change in that year was even more important. Until then, each task was learned from nothing. Now a network first read a large amount of ordinary text, learned how language works, and afterwards needed only a few examples of the task itself. Like a person who can already read before learning law.

Read widely first, specialise later. Everything since has followed that pattern.
# how
### Two systems that opened the door
| | [ELMo](model:elmo) | [ULMFiT](model:ulmfit) |
|---|---|---|
| Network | [LSTMs](topic:lstm-gru) reading in both directions | One LSTM language model |
| Offered | Better *word vectors* for any other model[^1802.05365] | A *recipe* for adapting a whole model[^1801.06146] |
| Use | Frozen, as extra input | Retrained for the task |

**ELMo** mixes its layers, and the task decides the mix. Lower layers knew more about grammar, higher ones more about meaning.

### ULMFiT's recipe
```steps
Pretrain: Learn to predict the next word on general text.
Adapt: Continue the same exercise on text from your field.
Fine-tune: Add a small classifier and train on a few hundred labelled examples.
```

The techniques it used to avoid forgetting are still around:
- **Gradual unfreezing:** train the last layer first, then open one more at a time.
- **Different rates per layer:** early layers know general things and change least.
- **Slanted schedule:** the learning rate rises quickly and falls slowly.

### The family tree
| Year | Step |
|---|---|
| 2015 | Dai and Le first train an LSTM on unlabelled text, then fine-tune it as a classifier[^1511.01432] |
| 2017 | CoVe borrows vectors from a translation model |
| 2018, early | ELMo and ULMFiT |
| 2018, June | [GPT-1](model:gpt-1): the same plan with a [Transformer](topic:transformer) |
| 2018, October | [BERT](topic:encoder-models): both directions at once, in every layer |

ELMo read left to right and right to left *separately* and joined the results. BERT's hidden-word exercise let every layer see both sides together.

### Getting one vector from many
A sentence gives one vector per token. To compare whole sentences you need one for all: take their **mean**, or the vector of a special first token. Plain BERT vectors are poor at this, so [sentence embedding models](topic:embedding-models) are trained for it.
# maths
**ELMo's mixture.** With $h_{t,j}$ the vector of token $t$ at layer $j$:

$$
\text{ELMo}_t=\gamma\sum_{j=0}^{L}s_j\,h_{t,j},\qquad s=\text{softmax}(w)
$$

The task learns only $L+1$ weights $w$ and the scale $\gamma$. The large network stays fixed.

**What it was trained on.** Two language models, one in each direction, with the sum of both log-likelihoods:

$$
\sum_{t=1}^{T}\Big(\log p(w_t|w_1,\dots,w_{t-1})+\log p(w_t|w_{t+1},\dots,w_T)\Big)
$$

Each half is blind to one side. That is why the two can't simply be merged in the middle layers: a word would see itself through the other direction, and the exercise would be trivial. BERT's answer was to hide the word.

**Rates per layer in ULMFiT:**

$$
\eta^{(l-1)}=\frac{\eta^{(l)}}{2.6}
$$

With a rate of $0.01$ at the top, a layer three levels down learns with $0.01/2.6^3=0.00057$, about 18 times more slowly.
# wrong
> BERT invented pretraining for language.

It made it popular and took it furthest. The idea was tried in 2015, and ULMFiT, ELMo and GPT-1 had all shown earlier in the same year that reading first and specialising later works.
