# plain
Ordinary software follows rules that a person wrote. Most modern AI finds its own rules by studying examples. Nobody tells a spam filter what spam is. It is shown thousands of messages marked "spam" or "not spam" and works out the difference.

That is why AI can do things nobody knows how to write down. You can recognise a friend's face, but you could not list the rules you use. A program that learns from examples doesn't need the list.

It is also why AI fails in odd ways. It knows what its examples showed it, not what you meant. When the world looks different from the examples, it can be wrong with full confidence.

**Artificial intelligence** is the name for the whole field: software that does things we would call intelligent if a person did them. It covers a chess program, a face unlock and a chatbot, which have little else in common.
# how
Four words are often used as if they meant the same. They sit inside each other.

| Term | Meaning | Example |
|---|---|---|
| **Artificial intelligence** | Any method for tasks that seem to need intelligence | Route planning, chess, chatbots |
| **Machine learning** | AI that learns from data | Spam filters, credit scoring |
| **Deep learning** | Machine learning with many-layered [neural networks](topic:neural-networks) | Speech recognition, face unlock |
| **Generative AI** | Deep learning that produces text, images, sound or code | [ChatGPT](tool:chatgpt), image generators |

### The main approaches
- **Rules and logic.** People write the knowledge down. See [symbolic AI](topic:symbolic-ai).
- **Search.** The machine explores possible futures. See [search and planning](topic:search-and-planning).
- **Learning with answers.** Examples come with the right result. See [supervised learning](topic:supervised-learning).
- **Learning without answers.** The machine finds structure itself. See [unsupervised learning](topic:unsupervised-learning).
- **Learning by trying.** Actions earn rewards. See [reinforcement learning](topic:reinforcement-learning).

Real products mix them. A self-driving car learns to see, searches for a path and obeys fixed safety rules.

### Narrow and general
A **narrow** system is strong at the tasks it was built for and useless outside them. A chess engine can't order a taxi. Large language models are broader than anything before, because so many tasks can be put into words. **Artificial general intelligence** would match people at nearly all mental work. There is no agreed definition and no agreed test, so be careful with claims that it has or hasn't arrived.

### The Turing test
In 1950 Alan Turing proposed replacing the question "can machines think?" with a game: can a judge tell the machine from a person by conversation alone[^10.1093/mind/LIX.236.433]? It remains a useful thought experiment. As a measurement it is weak, because it rewards seeming human more than being right. In a 2025 study with chats of five minutes, judges took GPT-4.5 for the person 73% of the time, though only when it had been told to play a human character[^2503.23674]. Today's systems are judged with [benchmarks](topic:llm-evaluation) and real tasks.

### Four questions for any "AI"
1. What was it trained on?
2. What exactly does it output: a label, a number, a text, an action?
3. How often is it wrong, and on whom?
4. Who checks the result before it matters?
# wrong
> AI thinks like a person.

It produces useful results by a different process. Fluent language is not proof of understanding, and it isn't proof of its absence either. Judge what a system does, not how human it sounds.
