# plain
A headteacher can't mark every exercise book. So they write down what a good piece of work looks like, and trained assistants do the marking by that list.

Training AI has the same problem. People would have to compare millions of answers, including dreadful ones nobody should have to read. The way out: a model does the comparing, guided by written principles.

Anthropic called its version **Constitutional AI**. The model gets a list of rules in plain language, something like "choose the answer that is less harmful and still helpful". It criticises its own answers against them, improves them, and learns from that.

That has an advantage beyond the cost. The rules are on paper. Anyone can read them, criticise them and change them. The taste of a few hundred anonymous raters can't be read anywhere.
# how
### Constitutional AI in two phases
```steps
Answer: The model answers a tricky question, at first perhaps badly.
Criticise: It gets a principle and names what violates it.
Revise: It rewrites the answer.
Learn: It is fine-tuned on the revised answers.
Compare: Later a model judges pairs of answers by the principles.
Strengthen: These judgements train the reward for reinforcement learning.
```

The first published version was trained for harmlessness without any human labels, while helpfulness still came from people[^2212.08073]. It's the basis of the [Claude models](model:claude-1).

Since then the rules themselves have changed. In January 2026 Anthropic replaced its list of single principles with [a long text](https://www.anthropic.com/constitution) that gives the reasons for each aim. The thinking behind it: whoever knows why a rule exists copes better with cases nobody foresaw. [By the company's account](https://www.anthropic.com/news/claude-new-constitution) it's used at several stages of training, and anyone may reuse it. How far a model really keeps to it has to be tested separately.

### The family
| Technique | Idea |
|---|---|
| **RLAIF** | AI choices in place of human ones. On summaries and dialogue about as good as human ones[^2309.00267] |
| **Direct RLAIF** | The judge scores during training, no separate reward model |
| **Self-rewarding models** | One model writes, judges and learns in rounds |
| **Rubrics as reward** | A separate list of criteria for each question |
| **Deliberative alignment** | The model learns the rules themselves and *thinks about them* before answering |
| **Character training** | Principles for traits such as curiosity or honesty |
| **Public constitution** | Citizens help to write the rules |

### Making the judge dependable
- Show the pair in both orders and average.
- Let it reason first, then judge.
- Use probabilities, not only "A" or "B".
- Use several principles or several judges.
- Compare regularly with human judgements, especially in disputed cases. See [LLM as judge](topic:llm-as-judge).

### Compared
| | People | AI with principles |
|---|---|---|
| Price per comparison | Dollars | Fractions of a cent |
| Speed | Days | Minutes |
| Criteria | In people's heads | Written down |
| Weakness | Tired, inconsistent, small group | Shares errors and taste with the model it judges |
# maths
**From a judge to a soft label.** The judge gives probabilities for "A" and "B". Ask in both orders and average:

$$
P(a\succ b)=\tfrac12\big(P_{\text{first}}(a)+P_{\text{second}}(a)\big)
$$

If the judge prefers whatever comes first, with $0.80$ in first place and $0.60$ in second, the fair value is $0.70$.

**The reward model** then learns from soft labels $p$ with cross-entropy:

$$
\ell=-\,p\log\sigma(r_a-r_b)-(1-p)\log\sigma(r_b-r_a)
$$

It is smallest at $\sigma(r_a-r_b)=p$. For $p=0.70$ that is a lead of $\ln\frac{0.7}{0.3}=0.85$.

**How errors dilute the signal.** If $a$ is really better with probability $q$ and the judge errs with probability $e$:

$$
q'=q(1-e)+(1-q)e
$$

With $q=0.80$ and $e=0.15$ that leaves $0.71$. Random errors blur the signal but don't turn it round.

**Several judges.** Three independent judges with 85% each reach by majority

$$
0.85^3+3\cdot0.85^2\cdot0.15=93.9\%
$$

The word *independent* is decisive. Three copies of one model make the same mistake together, and the majority is worth nothing.
# wrong
> No people are involved any more.

People write the principles, choose examples, check samples and decide when the result is good enough. What falls away is the piecework, not the responsibility.
