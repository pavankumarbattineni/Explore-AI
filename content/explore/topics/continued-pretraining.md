# plain
A well-read graduate spends a year in the law library. At the end they still know who Shakespeare was, but now they also think and speak like a lawyer.

**Continued pretraining** does this with a model. You take a finished one and let it go on reading, this time mostly texts from one field or one language: court rulings, medical articles, Tamil newspapers, program code. The exercise is the old one, guess the next word. Nobody has to write questions and answers.

This is a way to teach a model truly *new* knowledge on a large scale. But it needs a library, and not just a shelf. With a few hundred documents you are better off letting the model look things up.

And there's a risk: whoever reads only legal texts for a year may forget how to tell a joke.
# how
```steps
Measure first: Test the original model on the field and on general abilities.
Prepare the text: Clean and deduplicate it, and take care of licences and personal data.
Adapt the vocabulary: Only if the old one splits the new language into tiny pieces.
Read on: Next-token training with a small learning rate, mixed with general text.
Teach again: Repeat the instruction tuning, because part of it was overwritten.
Measure again: New abilities gained, old ones kept?
```

### Which way is the right one?
| | Text needed | Teaches |
|---|---|---|
| **[Prompt](topic:prompt-engineering)** | None | The task |
| **[Retrieval](topic:rag)** | Any amount | Facts with sources, can be updated |
| **[Fine-tuning](topic:supervised-fine-tuning)** | Hundreds to thousands of examples | Behaviour, format |
| **Continued pretraining** | From hundreds of millions of tokens | A field's language and ways of thinking |
| **Training from scratch** | Trillions | Everything |

### Techniques against forgetting
- **Replay:** 10 to 50% of the reading stays general.
- **Small learning rate,** usually a tenth of the original or less.
- **Freezing** parts, or training only [LoRA](topic:lora) at a high rank.
- **Merging:** average the old and the new model. See [model merging](topic:model-merging).
- **Adding new layers** and training only those.
- **Chat vector:** add the difference between the old chat model and the old base model to the new base model. That brings much of the instruction tuning back without training[^2310.04799].

### When the library is small
A model has to meet a fact in many wordings before it sticks. If there are only a few documents, another model can first write many different texts about their contents, and the model then reads those. In a study this worked, and it worked best together with [looking up](topic:rag)[^2409.07431]. But any mistake the writing model makes is learned along with the rest.

### New words for the vocabulary
A language the [tokenizer](topic:tokenization) hardly knows costs three to five times as many tokens. New tokens help. Start their vectors at the average of the pieces they replace, not at random values.

### Known examples
A study with the fitting title *Don't Stop Pretraining* showed the benefit for eight tasks in four fields[^2004.10964]. [Code Llama](model:code-llama) read on in program code[^2308.12950], [DeepSeekMath](model:deepseek-math) in mathematics. Many models for individual countries' languages were made this way. See [multilingual models](topic:multilingual-models).
# maths
**The goal as a mixture** with share $\lambda$ for the new field:

$$
L(\theta)=\lambda\,\mathbb E_{x\sim\text{field}}[\ell(x;\theta)]+(1-\lambda)\,\mathbb E_{x\sim\text{general}}[\ell(x;\theta)]
$$

With $\lambda=1$, nothing protects what was learned before.

**Holding on to important weights (EWC).** Penalise changes, more strongly where a weight mattered:

$$
L=L_{\text{field}}+\frac\mu2\sum_iF_i\,(\theta_i-\theta_i^{\text{old}})^2,\qquad F_i=\mathbb E\left[\Big(\frac{\partial\log P}{\partial\theta_i}\Big)^2\right]
$$

$F_i$, the Fisher information, says how sensitively the model reacts to weight $i$.

**What it costs.** For 7 billion parameters and 1 billion tokens:

$$
6ND=6\cdot7\cdot10^9\cdot10^9=4.2\times10^{19}
$$

At $4\times10^{14}$ useful operations per second that is 105,000 seconds, about 29 GPU hours. The computing is affordable. Good text and careful testing are the expensive part.

**What new tokens save.** If a text of 1,000 words costs 3,000 tokens before and 1,300 after, the model writes $2.3$ times faster, and $2.3$ times as much text fits into the [window](topic:long-context).

**The chat vector:** $\theta_{\text{new chat}}=\theta_{\text{new base}}+(\theta_{\text{old chat}}-\theta_{\text{old base}})$.
# wrong
> We have 500 PDFs, so we should train our own model.

500 documents are a job for [retrieval](topic:rag). It's ready within days, names its sources, and tomorrow's document is included tomorrow.
