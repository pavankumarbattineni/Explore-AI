# plain
Once every phone had its own charger. Then came USB, and one cable fitted all.

With AI it was the same. Anyone who wanted to connect a chat program to a calendar wrote a special connection. For the next program the same again. And for every further tool another one.

The **Model Context Protocol**, MCP for short, is the USB plug. Whoever offers a tool builds *one* MCP server. Whoever builds an AI application puts in *one* socket. After that everything fits with everything. Anthropic proposed it at the end of 2024, and a little later competitors were using it too. Today it belongs to a neutral foundation.

A plug says nothing about quality, though. A bad tool remains bad. And just as you wouldn't plug in any USB stick you found in the street, you shouldn't connect any server you don't know.
# how
### Who talks to whom
```steps
Host: The application you use, such as a chat program or an editor.
Client: A connection inside the host, one per server.
Server: Offers abilities, for example for GitHub, a database or your files.
Source: The actual system behind it.
```

### What a server offers
| Kind | Who decides? | Example |
|---|---|---|
| **Tools** | The model | Create a ticket |
| **Resources** | The application | The content of a file |
| **Prompts** | The person | "/weekly-report" |

A server can also ask the user something in the middle of a job. With **extensions** it can hand back an interactive surface ([MCP Apps](tool:mcp-apps)) or carry out longer tasks in the background.

### Two ways to run it
| | Locally | Remotely |
|---|---|---|
| Transport | Standard input and output | HTTP |
| Suitable for | Files, own computer | Services for many people |
| Login | None needed | OAuth |
| Danger | Runs with *your* rights | Data goes to a stranger |

### What changed in 2026
The revision of 28 July 2026 made the protocol **stateless**. Formerly client and server agreed on a session first. Now each request stands alone, and a server describes itself when asked. That makes it much easier to run on many machines at once.

- **Questions without a held line.** If a server needs something from you, it answers "I still need this", and the client sends the request again with the reply.
- **Lists can be kept.** A server says how long its list of tools stays valid.
- **On the way out:** *sampling*, where a server borrowed the client's model, *roots* and *logging*. They still work, but new servers shouldn't use them.

### What comes next
From now on there are two versions a year. The next is planned for [30 March 2027](https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/). The [plan](https://blog.modelcontextprotocol.io/posts/mcp-roadmap/) names servers that report events by themselves, identities for agents that work without a person present, and servers that show their tools bit by bit. Moving files is [being tried out](https://blog.modelcontextprotocol.io/posts/exploring-file-uploads-and-downloads-in-mcp/).

### Building a good server
- Think in tasks, not in interface endpoints: "free appointment", not fifteen calls.
- Few tools with clear descriptions. See [tool calling](topic:tool-calling).
- Short results, and paging for long ones.
- Mark which tools only read and which change something.
- Check rights in the server, not in the model.

### Dangers
| Danger | Protection |
|---|---|
| **Hidden orders in the description** | Read before connecting |
| **Later changes** | Pin the version, be warned of changes |
| **Data flowing between servers** | Don't give one agent untrusted sources and secrets together |
| **Passing on keys** | Every server gets its own |
| **Too many tools** | Load only what's needed |

More on this under [agent security](topic:agent-security).

### Tools
[FastMCP](tool:fastmcp) makes building servers easy, and the [MCP Registry](tool:mcp-registry) lists public ones. Widely used are the servers for [GitHub](tool:github-mcp-server), [Playwright](tool:playwright-mcp), [Chrome DevTools](tool:chrome-devtools-mcp), [Context7](tool:context7) and [Serena](tool:serena).
# maths
**Why a standard pays off.** $N$ applications and $M$ tools need

$$
N\cdot M\text{ connections without it},\qquad N+M\text{ with it}
$$

For $N=10$ and $M=50$ that's 500 against 60. And a new tool costs 1 piece of work in place of 10.

**What connected servers cost.** Every tool description is in the window. With 8 servers of 12 tools of 250 tokens each:

$$
8\cdot12\cdot250=24{,}000\text{ tokens}
$$

before the first question is asked. If only names and one line each are loaded (30 tokens), and the 5 needed ones in full, it's $2{,}880+1{,}250=4{,}130$.

**More choice, more mistakes.** Suppose the model confuses the right tool with each similar one with probability $2\%$. With 3 similar ones it's right $0.98^3=94\%$ of the time, with 20 only $67\%$. Clear names and fewer tools help more than a larger model.

**Trust in many servers.** If each of $k$ unknown servers is compromised with $1\%$, at least one is with $1-0.99^k$. With 10 servers it's 9.6%. And *one* is enough if they all share the same window.
# wrong
> MCP makes the model cleverer.

It makes connecting easier. Whether the result is any good depends on the tool behind it and on how clearly it's described.
