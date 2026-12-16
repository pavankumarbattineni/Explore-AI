# plain
Some programs have no back entrance. No interface for other programs, only windows, buttons and menus for people.

An agent that can operate a computer simply uses the same door as you. It looks at the screen, recognises the button "Continue", moves the mouse there and clicks. Then it looks again to see what happened.

That's immensely practical, because *everything* is made for it: the tax portal, the old warehouse software, the web shop.

And it's laborious. People recognise at a glance what matters on a page. The agent has to evaluate a picture before every click, and a cookie banner can throw it off course. Where there's a proper interface, take that. Operating a screen is the solution when there's no better one.
# how
```steps
Look: Take a screenshot, or read the structure of the page.
Find: Where's the element I need?
Decide: Click, type, scroll, wait, or ask?
Act: Mouse and keyboard, one action at a time.
Compare: Did the page change as expected?
Continue: Until the goal is visible on the screen.
```

### How does it see?
| View | Advantage | Disadvantage |
|---|---|---|
| **Screenshot** | Works with everything | Slow, small targets are missed |
| **Accessibility tree** | Names and roles of the elements, exact | Missing in badly built programs |
| **Page structure (DOM)** | Complete | Very long |
| **Marks** | Number the elements in the picture, the model says "17" | Extra step, like [OmniParser](tool:omniparser) |
| **Mixed** | Structure first, picture when in doubt | The best standard |

### From most to least dependable
1. A real interface (API) or an [MCP server](topic:mcp).
2. A recorded script with [Playwright](tool:playwright), with AI only for the unclear steps.
3. An agent in the browser.
4. An agent on the whole desktop.

### Tools
| For | Tools |
|---|---|
| **Browser agents** | [Browser Use](tool:browser-use), [Stagehand](tool:stagehand), [Skyvern](tool:skyvern), [Playwright MCP](tool:playwright-mcp), [Chrome DevTools MCP](tool:chrome-devtools-mcp) |
| **Browsers in the cloud** | [Browserbase](tool:browserbase), [Steel](tool:steel-browser), [Lightpanda](tool:lightpanda) |
| **In the assistants** | [ChatGPT](tool:chatgpt), [Claude](tool:claude-app), [Gemini](tool:gemini-app), [Copilot](tool:microsoft-copilot). [Compare them](/explore/assistants) |
| **Desktop** | [Agent S](tool:agent-s), [Cua](tool:cua), [Open Interpreter](tool:open-interpreter) |

### How good are they?
WebArena tests tasks in copied websites[^2307.13854], OSWorld in real operating systems[^2404.07972]. When OSWorld appeared, people solved about 72%, the best model 12%. In October 2024 [Claude 3.5 Sonnet](model:claude-3.5-sonnet) became the first large model with public computer use. In 2026 the best agents passed the human score on this test.

So there is a harder one. **OSWorld 2.0** (June 2026) has 108 jobs that take a skilled person about 1.6 hours each and lead through several programs[^2606.29537]. The [best entry on its board](https://snorkel.ai/leaderboard/os-world-2-0/), Claude Opus 5, finishes 44% of them completely. Makers often quote the score for *partly* finished jobs, which is 78% for the same run. Ask which one you're being shown.

### Safety
- Run it in **its own** browser profile or virtual machine, without your saved passwords.
- Type in passwords and payments **yourself**.
- Pages can contain **instructions to the agent**, in tiny print or in a picture. See [agent security](topic:agent-security).
- Allow only certain sites, record everything, and ask before sending.
# maths
**Many clicks, many chances to slip.** If one action succeeds with $q$ and 30 are needed:

| $q$ | $q^{30}$ |
|---|---|
| 0.95 | 21% |
| 0.97 | 40% |
| 0.99 | 74% |
| 0.995 | 86% |

That's why looking again after each step matters so much: an error noticed is repaired, an unnoticed one carries on.

**Hitting the target.** The model returns a point $(\hat x,\hat y)$. If the error in each direction is normally distributed with $\sigma$ pixels, and the button is $w$ by $h$ pixels, the chance of a hit is

$$
\Big(2\Phi\big(\tfrac{w}{2\sigma}\big)-1\Big)\Big(2\Phi\big(\tfrac{h}{2\sigma}\big)-1\Big)
$$

For $\sigma=6$: a button of $80\times30$ is hit with $98.8\%$, a small cross of $12\times12$ with only $47\%$. It helps to enlarge a section of the screen, which makes $\sigma$ smaller.

**What a picture costs.** If a model divides an image into squares of $28\times28$ pixels, a screen of $1280\times800$ is about $46\cdot29=1{,}334$ tokens. 40 steps with every image kept in view would add up to over a million tokens read. So usually only the last few images are kept.
# wrong
> It can do everything I can do on a computer.

It can operate everything, but not everything reliably. Short, clear jobs go well. Of the long ones across several programs, more than half still aren't finished completely.
