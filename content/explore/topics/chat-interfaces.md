# plain
Imagine a colleague who says nothing for thirty seconds, then talks for five minutes without a pause, can't be interrupted and doesn't say how they know. You'd avoid them.

Many AI programs are like that. The model behind them may be brilliant, but working with it is tiring.

A good interface shows what's happening: "I'm searching your documents." It shows where something comes from. You can stop it, change the question, try again. And before something important happens, it asks, precisely and without fuss.

Also worth considering: is a chat the right thing at all? An empty text box asks a lot. Sometimes a button "Summarise" in exactly the right place is worth more than the cleverest conversation.
# how
### The most important building blocks
| Block | Done well |
|---|---|
| **Streaming** | Text appears at once. The page doesn't jump, and reading further up isn't disturbed |
| **Status** | "Reading contract.pdf (3 of 5)", not only a spinning circle |
| **Sources** | Right at the statement, with one click to the passage |
| **Tools** | In plain words, details to unfold |
| **Stop** | Always visible, works immediately, what's been written stays |
| **Edit and repeat** | Change an earlier question, compare variants |
| **[Approval](topic:human-in-the-loop)** | Shows exactly what will happen |
| **Uncertainty** | "I found nothing about this", not a confident guess |
| **Feedback** | Thumb and reason, and someone reads it |
| **Results beside it** | Documents, tables and code in a panel of their own, not in the flow of the chat |

### Not only chat
| Form | When |
|---|---|
| **Button or menu item** | Clear, frequent task |
| **Suggestion on the spot** | While writing or programming |
| **Form** | The same information is always needed |
| **Panel beside the work** | Working together on one document |
| **Background with a message** | Takes longer than a minute |
| **[Voice](topic:realtime-voice)** | Hands are busy |

### Generated interfaces
Here a model chooses the fitting display while running: a map, a chart, a form. Sensible rule: it chooses from *your* building blocks and fills in the data. It doesn't write free program code for the browser. [AG-UI](tool:ag-ui), [A2UI](tool:a2ui) and [MCP Apps](tool:mcp-apps) are standards for this, see [protocols](topic:agent-protocols).

### The first minute
The empty field frightens people off. Show three real examples that fit the person. Say what it *can't* do. And label it as AI. In the EU that has been a [legal duty](topic:ai-policy) since August 2026, unless it's obvious.

### Accessibility
Screen readers shouldn't read out every fragment of streaming text. Announce finished paragraphs. Everything must work with the keyboard, and colour must not be the only signal. Movement should respect the setting "reduced motion".

### Tools
| For | Tools |
|---|---|
| **Into your own web app** | [AI SDK](tool:vercel-ai-sdk), [assistant-ui](tool:assistant-ui), [CopilotKit](tool:copilotkit) |
| **Quickly in Python** | [Streamlit](tool:streamlit), [Gradio](tool:gradio) |
| **Finished chat programs to host yourself** | [Open WebUI](tool:open-webui), [LibreChat](tool:librechat), [LobeHub](tool:lobehub) |

Chainlit, which many Python guides still use, was archived in October 2026.

### Safety
Show the model's text as text, never as executable HTML. Images with addresses from the answer can leak data: load only from permitted sources. Put foreign interface parts in an isolated frame.
# maths
**Why streaming feels fast.** An answer of 400 tokens at 50 per second takes 8 s. Without streaming the person waits

$$
0.5+\frac{400}{50}=8.5\text{ s}
$$

With it they wait 0.5 s. People read about 4 words, or 5 to 6 tokens, per second. So 50 tokens per second is already nine times faster than reading, and more speed helps little with text that's *read*. It does help with code and in the background.

**Known limits of perception:** up to 0.1 s feels immediate, up to 1 s the train of thought continues, and after 10 s attention wanders. Anything above needs a progress display.

**Smoothing.** Tokens arrive in bursts. If $b$ characters are waiting, show per image frame

$$
\max\Big(1,\;\Big\lceil\frac{b}{k}\Big\rceil\Big)
$$

With $k=8$ a backlog of 80 characters is worked off at first with 10 per frame and then ever more gently. It looks calm and never falls far behind.

**Is the feedback meaningful?** If only $2\%$ of people click on a thumb, and unhappy ones do so five times as often as happy ones, then from $10\%$ unhappy ones come

$$
\frac{0.1\cdot5}{0.1\cdot5+0.9\cdot1}=36\%
$$

thumbs down. The absolute figure says little. A *change* from one week to the next says a lot.
# wrong
> Chat is the best interface for AI.

It's the most flexible one and the one that demands most of the person. For a clear, recurring task a button, a table or a suggestion in the right place is usually better.
