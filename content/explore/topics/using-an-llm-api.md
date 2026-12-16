# plain
Imagine an expert who answers brilliantly and forgets everything after every letter. If you want to ask something further, you have to send the *entire* previous correspondence again. And you pay by weight: for what you send and, rather more, for what comes back.

That's exactly how the programming interface of a language model works. Your program sends a package with the whole conversation, and the model sends back the next contribution. The chat that seems to remember you is an illusion your program creates.

Once you've understood this, you understand most of the bills and most of the bugs. Why long chats get expensive. Why the model suddenly no longer knows what was at the beginning. And why it's worth keeping things short.
# how
### A request
```json
{
  "model": "name-of-the-model",
  "max_tokens": 500,
  "messages": [
    { "role": "system", "content": "You answer briefly." },
    { "role": "user", "content": "What is a token?" }
  ]
}
```

Back come the text, or a wish to use a [tool](topic:tool-calling), and two things beginners overlook: the **stop reason** and the **token counts**.

| Stop reason | Meaning | What to do |
|---|---|---|
| Finished | All is well | |
| Length limit | Cut off in the middle | Raise the limit or continue |
| Tool | It wants to call something | Run it and send the result |
| Refused | Safety | Show it clearly, don't simply repeat |

Field names differ slightly between providers.

### The techniques
| Technique | Benefit |
|---|---|
| **Streaming** | Text appears at once. Feels much faster |
| **[Prompt caching](topic:cache-engineering)** | Repeated beginnings cost a fraction |
| **Batch** | Hours later, often at half the price. For mass jobs |
| **[Structured output](topic:structured-outputs)** | Readable for programs |
| **Images, files, sound** | As additional content in a message |
| **Effort level** | More or less [thinking](topic:reasoning-models) |
| **Stored state** | Some interfaces keep the history for you, such as OpenAI's [Responses API](tool:openai-responses) |
| **Background** | Start a long job, hang up and fetch the result later |
| **Cancel** | Stop paying when the person goes away |

### Dealing with errors
```steps
Too many requests: If the answer says how long to wait, do that. Otherwise try again after growing pauses, plus a random share.
Overloaded or timeout: The same, with at most three or four attempts.
Wrong request: Don't repeat. Read the message.
Too long: Shorten the history or choose another model.
Still no luck: Switch to another model, or say honestly that it isn't working now.
```

### Rules that save trouble
- Keys belong on the **server**, never in the browser or the app.
- Always set an upper limit for output tokens, time and monthly spending.
- Model names in the **configuration**. Models are retired on published dates.
- Keep your own tests ready for the change.
- Log token counts and costs per feature.

### Where to get access
Direct from the makers ([OpenAI](tool:openai-platform), [Claude](tool:claude-platform), [Gemini](tool:gemini-api), [Mistral](tool:mistral-platform), [DeepSeek](tool:deepseek-platform), [xAI](tool:xai-api)), through clouds ([Bedrock](tool:amazon-bedrock), [Foundry](tool:microsoft-foundry)), fast hosts for open models ([Groq](tool:groq), [Cerebras](tool:cerebras), [Fireworks](tool:fireworks-ai), [Together](tool:together-ai)) or collectively through [OpenRouter](tool:openrouter).

Many understand the same format, OpenAI's *Chat Completions*, so that only the address has to be changed. OpenAI itself [recommends](https://developers.openai.com/api/docs/guides/migrate-to-responses) its newer Responses API for new projects. Its Assistants API, which many older guides use, was switched off on 26 August 2026.
# maths
**The bill for a request:**

$$
\text{cost}=\frac{n_{\text{new}}\,p_{\text{in}}+n_{\text{cache}}\,p_{\text{cache}}+n_{\text{out}}\,p_{\text{out}}}{10^6}
$$

Example with invented prices of 3, 0.30 and 15 dollars per million: 1,000 new tokens, 9,000 from the cache, 400 output gives

$$
\frac{3{,}000+2{,}700+6{,}000}{10^6}=0.0117
$$

A little over a cent. The 400 output tokens cost more than the 1,000 new and 9,000 cached ones together.

**Why chats get expensive.** If each turn adds 500 tokens and everything is sent every time, 20 turns need

$$
500\cdot\frac{20\cdot21}2=105{,}000
$$

tokens, though only 10,000 are new. With twice as many turns it's nearly four times as much.

**Waiting with growing pauses.** In attempt $k$, wait a random time from

$$
\big[0,\;\min(t_{\max},\,t_0\,2^k)\big]
$$

The doubling gives the server time to recover. The randomness prevents a thousand clients from all coming back at the same instant.

**Batch or at once?** 100,000 reviews of 800 input and 50 output tokens: $80$ million at 3 dollars plus $5$ million at 15 are 315 dollars, in batch mode at half price 157.50.
# wrong
> The interface remembers my chat.

It doesn't, unless you use a feature that stores the state. Otherwise your program has to send along everything that should be known.
