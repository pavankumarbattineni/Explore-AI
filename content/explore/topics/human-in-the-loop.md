# plain
A bank clerk pays out small sums alone. For large ones they fetch the manager. Not because they can't count, but because some mistakes can't be undone.

With AI agents you have to draw the same line. Reading a file? Go ahead. Drafting an e-mail? Gladly. *Sending* it to 4,000 customers? Show me first.

That sounds as if you should ask as often as possible. The opposite is true. Someone who has to click "Allow" fifty times a day no longer reads by the tenth time. They click. And the one dangerous question slips through among them.

So the art isn't to ask often, but to ask at the *right* moment, about what matters, and to show clearly what will happen.
# how
### Four levels by consequence
| Level | Examples | Rule |
|---|---|---|
| **Read** | Search, open | Without asking |
| **Draft** | Text, plan, change on a copy | Without asking, but visible |
| **Change, reversible** | Edit a file with history | Allow, with "undo" |
| **Send, pay, delete, publish** | E-mail, transfer, data loss | Ask every time |

Two questions are enough to classify an action: *How bad would a mistake be? Can it be undone?*

### Forms of participation
| Form | The person… |
|---|---|
| **Before (in the loop)** | approves every important step |
| **Alongside (on the loop)** | watches and can step in |
| **Afterwards** | reviews the result or samples |
| **As a tool** | is asked by the agent when it doesn't know how to go on |
| **As a teacher** | corrects, and the correction becomes a rule or an example |
| **Taking over** | continues by hand in the middle |

### A good question
```steps
Pause: The run stops and its state is saved, even for days.
Show: Exactly what will happen: recipient, amount, changed lines.
Explain: Why, in one sentence, and what the alternative is.
Answer: Yes, no, change, or "always allow this".
Continue: From the same point, with the decision recorded.
```

Show the *real* action, not the model's description of it. A deceived agent describes a harmful step quite harmlessly.

### Against approval fatigue
- Combine small decisions into *one* question.
- Permit harmless things in general, for example within one folder.
- Limit by [sandbox](topic:agent-sandboxes) in place of questions.
- Measure: if 99% are approved, you're asking too much. If approval comes after one second, nobody is reading.
- Now and then insert a wrong one to see whether it's noticed.

### A machine as the first checker
Some coding agents now let a second model look at every step. It lets harmless ones through and stops those that delete something, can't be undone or reach outside the project. The person is asked only when it gets stuck. [Claude Code](tool:claude-code) has worked this way by default on most plans since [August 2026](https://claude.com/blog/auto-mode-default-in-claude-code).

Its maker Anthropic gives a reason that fits the fatigue above: people approved 97% of the questions. In an experiment, 1,053 testers stopped only 14% of the dangerous commands, and the second model stopped 89%. Those are the maker's own figures, and 89% isn't 100%. So sandbox and limits stay.

### What the law says
The EU AI Act demands effective human oversight for high-risk uses, by people with the competence and authority to intervene. After a postponement that applies from December 2027. See [AI policy](topic:ai-policy). Responsibility can't be handed to a machine.

### Tools
[LangGraph](tool:langgraph), the [OpenAI Agents SDK](tool:openai-agents-sdk) and the [AI SDK](tool:vercel-ai-sdk) can pause and continue runs. [CopilotKit](tool:copilotkit) supplies the matching interface.
# maths
**When to ask?** An action goes wrong with probability $p$ and then causes damage $D$. Asking costs $c$ (a person's time), and the person notices an error with probability $h$. Asking is worthwhile if

$$
p\,h\,D>c
$$

| Action | $p$ | $D$ | $phD$ with $h=0.8$ | Ask at $c=1$? |
|---|---|---|---|---|
| Read a file | 5% | 0 | 0 | No |
| Change in a copy | 5% | 2 | 0.08 | No |
| E-mail to a customer | 2% | 200 | 3.20 | Yes |
| Transfer | 1% | 5,000 | 40 | Yes |

**Fatigue changes $h$.** Suppose attention falls with the number $n$ of questions per day, $h(n)=0.9\,e^{-n/50}$:

$$
h(5)=0.81,\qquad h(50)=0.33,\qquad h(200)=0.02
$$

Those who ask 200 times a day get practically no protection at all. Fewer questions catch more errors.

**Reviewing samples.** If $2\%$ of the results are wrong and you look at $m$ of them at random, you see at least one wrong one with $1-0.98^m$. For $m=50$ that's 64%, for $m=150$ 95%.

**Person plus machine** only beats both alone if they make *different* mistakes. If the person trusts the suggestion blindly, the result is simply that of the machine.
# wrong
> A human in the loop makes it safe.

Only if that person has time, information and the power to say no. Otherwise they're merely the one who gets the blame afterwards.
