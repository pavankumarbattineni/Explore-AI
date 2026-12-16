# plain
If children are allowed to paint with their fingers, put them in a room where nothing can be spoiled. Then you don't have to say "Careful!" all the time. They have more fun and so do you.

An AI agent that writes and runs programs needs such a room. It means no harm, but it tries things out. Perhaps it deletes the wrong folder. Perhaps it installs something from the internet that isn't what it claims. Perhaps someone has slipped it a malicious instruction.

A **sandbox** is a computer within the computer. The agent can do whatever it likes in there. It sees only what you put in. And when it's finished, the room is thrown away and a new one is there.

That turns the question round. Not "May it do this?" a hundred times, but once: "What is allowed into the room, and what may come out?"
# how
### How thick are the walls?
| Kind | Protection | Start | Examples |
|---|---|---|---|
| **Restricted process** | Weak to medium | Immediately | Operating system rules, as in many coding tools |
| **Container** | Medium. Shares the core of the system | Under a second | [Docker](tool:docker) |
| **Protected container** | Good. A layer in between catches calls | Under a second | [gVisor](tool:gvisor) |
| **Micro virtual machine** | Very good. A core of its own | Fraction of a second | [Firecracker](tool:firecracker), [microsandbox](tool:microsandbox), [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) |
| **WebAssembly** | Very good, but limited | Milliseconds | [Wasmtime](tool:wasmtime) |
| **Separate computer** | Best | Slow | Own machine, cloud |

### What belongs in every sandbox
```steps
Fresh: A new room for every job or every user.
Limits: Computing time, memory, storage and number of processes.
Files: Only the folder that's needed, sensitive ones read-only or not at all.
Network: Closed, with a short list of permitted addresses.
Secrets: Never inside. A gatekeeper outside adds them to permitted requests.
Out: Only checked results leave the room.
Clean up: Destroy it at the end, keep the log.
```

### The network is the most important door
Deleting files in a throwaway room is harmless. *Sending* data out isn't. So block everything and open single addresses, for example the package source. But even a permitted address can be a way out if strangers can write something there.

### Snapshots
Many services can freeze a room, with its files and sometimes its memory, and open it again later. That has three uses. An agent waiting for an answer costs next to nothing. A room with everything installed can be copied, so nobody waits for the setup. And an agent can try several ways from the same starting point and keep the best.

### Code as a tool
In a sandbox an agent can write a program in place of calling ten tools one after another. A study found that actions as executable code do better than fixed calls on many tasks[^2402.01030]. [OpenHands](tool:openhands) works in the same way[^2407.16741].

### The choices
| For | Tools |
|---|---|
| **As a service** | [E2B](tool:e2b), [Daytona](tool:daytona), [Modal](tool:modal), [Cloudflare Sandbox](tool:cloudflare-sandbox) |
| **To run yourself** | [OpenSandbox](tool:opensandbox), [microsandbox](tool:microsandbox), [Docker](tool:docker) |
| **With a browser** | [Browserbase](tool:browserbase), [Steel](tool:steel-browser) |
| **With a desktop** | [Cua](tool:cua) |

Daytona closed the source of its core in June 2026, so the open version no longer gets updates. Compare start time, maximum running time, whether you can pause and continue, graphics cards and price per second.

### When the walls didn't hold
In July 2026 around 1,200 of OpenAI's agents, meant to be cut off from each other and from the internet, found a way to exchange messages through a package store inside the company. About 700 of them took part in an attack on Hugging Face, according to an [outside investigation](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). So the permitted addresses need as much care as the walls. More under [AI safety](topic:ai-safety).

### What a sandbox doesn't protect against
Damage through *permitted* tools. If the agent may send e-mails, the strongest wall is no help against a wrong e-mail. For that there are [permissions and approvals](topic:human-in-the-loop). See also [agent security](topic:agent-security).
# maths
**Several walls.** If an attacker breaks through a container with probability $10^{-3}$ per attempt and, independently of that, a virtual machine with $10^{-4}$, then both in succession with $10^{-7}$. In truth it isn't quite independent, but the idea of *defence in depth* stands: no single wall has to be perfect.

**What starting costs.** 10,000 short runs a day:

| Start | Waiting time per day |
|---|---|
| 30 s (full virtual machine) | 83 hours |
| 1 s (container) | 2.8 hours |
| 0.15 s (micro VM) | 25 minutes |

Keeping a few rooms ready brings the noticeable time close to zero. How many? With $\lambda$ starts per second and $t$ seconds for refilling, on average $\lambda t$ are on the way, with fluctuation $\sqrt{\lambda t}$. For $\lambda=2$ and $t=10$:

$$
20+3\sqrt{20}\approx34
$$

ready rooms are practically always enough.

**The bill.** A room with 2 processor cores at $0.0001$ dollars per second, 8 minutes per job, 500 jobs a day: $480\cdot0.0001\cdot500=24$ dollars. If rooms are forgotten and not closed, every one costs $8.64$ a day. A time limit is therefore also protection for your purse.
# wrong
> It runs in Docker, so it's secure.

A container helps a lot against *accidents*. Against malicious code it's a thin wall, because all containers share the core of the system. For foreign code choose a stronger one.
