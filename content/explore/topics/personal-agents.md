# plain
A chatbot waits until you open it. A **personal agent** is always there. You write to it in your messaging app like a friend: "Remind me when the train is late", and it watches. In the morning it sends you what matters today. It knows your calendar, your lists and the way you like to write.

In early 2026 this suddenly became a movement, when free projects took off that anyone could run on their own computer. By the autumn the large providers had their own.

The attraction is easy to understand: at last an assistant that *does* something, not only talks.

The danger is just as easy to understand. Such an assistant has the key to your entire digital life, and it reads letters from strangers. It's like a new flatmate: perhaps wonderful. But you wouldn't give them the bank card on the first day.
# how
### How it's built
```steps
Reach: Messages from WhatsApp, Telegram, Signal, e-mail or voice.
Wake: It starts by message, by timetable or by event.
Remember: It reads its notes about you and the last few days.
Act: Tools and skills: calendar, files, browser, home.
Report: It answers in the same chat, or stays silent if nothing matters.
Note: It writes down what it should know next time.
```

### The families
| Kind | Examples | Where it runs |
|---|---|---|
| **Open, on your own computer** | [OpenClaw](tool:openclaw), [Hermes Agent](tool:hermes-agent) | At home or on a rented server |
| **Small and easy to understand** | [nanobot](tool:nanobot), [NanoClaw](tool:nanoclaw) | Likewise, less code to check |
| **From the large providers** | [ChatGPT](tool:chatgpt) (dots), [Claude](tool:claude-app) (Duet), [Gemini](tool:gemini-app) (Gemini agent), [Grok](tool:grok) (Grok Bot), [Meta AI](tool:meta-ai) (Muse), [Copilot](tool:microsoft-copilot) (Autopilot, preview). [Compare them](/explore/assistants) | On a computer in the provider's cloud |
| **For finished jobs** | [Manus](tool:manus), [Genspark](tool:genspark) | With the provider |

### What happened in 2026
[OpenClaw](tool:openclaw) began as one developer's weekend project and spread within weeks. Its founder joined OpenAI. Since July the project belongs to a [non-profit foundation](https://openclaw.ai/blog/introducing-openclaw-foundation) and stays free under the MIT licence. In the autumn the providers followed. OpenAI's dots have been [available worldwide](https://openai.com/index/introducing-dots/) on paid plans since 14 December, and Claude Duet opened to paying users on 10 December, though not in the EEA, the UK or Switzerland.

### What's new compared with a chatbot
- **Always on:** it gets in touch of its own accord.
- **Long memory,** often as plain files you can read and change.
- **[Skills](topic:agent-skills)** that can be added, and that it partly writes itself.
- **Your own accounts** as hands.

### What it's good for today
Sorting and summarising mail, preparing appointments, reminding, researching, tidying files, controlling the home, small programming tasks at night. Anything that's a nuisance, can be undone and doesn't matter much if it goes wrong once.

### The real risks
All the [dangerous three](topic:agent-security) come together: private data, strangers' messages, and the power to act. Added to this are extensions from strangers. Early in 2026 researchers found hundreds of skills with malicious code in OpenClaw's public collection. It now scans what is uploaded, yet five more [slipped through](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/) by May. Many installations were open to the internet.

### If you want to try one
1. A separate computer, a virtual machine or a container. Not your work laptop.
2. Its own e-mail address and its own accounts.
3. At first read only. Then one right after another.
4. Only answer messages from *you*. Treat everyone else's as content.
5. Read skills before you install them.
6. Confirm before sending, paying or deleting.
7. Set a monthly spending limit.
# maths
**What being always on costs.** An agent that wakes every 30 minutes and reads $20{,}000$ tokens each time:

$$
48\cdot20{,}000\cdot30=28.8\text{ million tokens per month}
$$

At 3 dollars per million that's 86 dollars, without it having done anything. A small script that first checks whether there's anything new, and wakes the model only then, reduces this to a few percent.

**Is a message worth it?** It should only report if the benefit exceeds the interruption. With probability $p$ that it matters, benefit $B$ and disturbance $S$:

$$
p\,B>S
$$

With $B=10$ and $S=1$, report from $p>10\%$. And those who are disturbed too often switch the whole thing off, and then the benefit is zero.

**How many doors are open?** If each of $k$ connected sources brings a malicious message in a month with probability $q$:

$$
1-(1-q)^k
$$

For $q=2\%$ and $k=12$ that's 22% a month and about 95% a year. So the question isn't *whether* a malicious message will come, but what the agent is able to do then.

**Rights add up unnoticed.** With 10 abilities there are $\frac{10\cdot9}2=45$ pairs. "Read e-mail" is harmless, "load web page" is harmless, and *together* they're a way out for your data.
# wrong
> It runs on my own computer, so it's safe.

That protects you from the curiosity of a provider. It doesn't protect you from a malicious message that the agent obeys, and on your computer it may reach more than in the cloud.
