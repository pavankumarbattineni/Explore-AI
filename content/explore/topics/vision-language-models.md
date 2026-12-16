# plain
You photograph your fuse box and ask: "Which switch is off?" To answer, you need eyes, language and something that connects the two.

**Vision-language models** have all three. They read tables in photos, explain charts, describe a picture to a blind person, see on a screenshot where the button is, and help with your child's homework when you hold the sheet in front of the camera.

It began with a simple game. Millions of pictures and captions, all mixed up: which belongs to which? Whoever can play that has learned something about both worlds at once.

You should know one thing. These models describe so fluently that it's easy to overlook when they're wrong. They sometimes see things that *could* be there. With a holiday photo that's funny. With an invoice it isn't.
# how
### Three ways of building
| Way | Idea | Example |
|---|---|---|
| **Contrast** | Picture and text onto the same map. Finds and compares, doesn't write | [CLIP](model:clip)[^2103.00020], SigLIP[^2303.15343] |
| **Bridge** | Finished eyes + finished language model + a small connecting piece | [Flamingo](model:flamingo)[^2204.14198], BLIP-2[^2301.12597], [LLaVA](model:llava)[^2304.08485] |
| **From the start** | Trained with pictures and text mixed | Most large models today, see [omni models](topic:omni-models) |

Many now understand video as well, usually as a row of single pictures. What happens between two of them is lost. [GPT-6.3 Astra](model:gpt-6.3-astra) of December 2026 takes in motion and sound directly, according to OpenAI.

### How the bridge works
```steps
Look: A Vision Transformer turns the picture into patches with meaning.
Translate: A small layer converts them into the language model's format.
Insert: They stand in the text like words.
Answer: The language model reads both and writes.
```

### What they can do
| Task | Example |
|---|---|
| **Answering questions** | "Is there milk in the fridge?" |
| **Reading documents** | Invoices, charts, handwriting. See [document processing](topic:document-processing) |
| **Pointing** | Give the coordinates of an object |
| **Comparing** | What's changed between two pictures? |
| **Video** | Summarise, find a point in time |
| **Operating screens** | See [computer use](topic:computer-use) |
| **Searching** | Find pictures by description |
| **Controlling robots** | See [robotics](topic:robotics-vla) |

Open models do this too. Qwen3-VL understands long documents, hours of video and spatial relationships[^2511.21631], and the small versions of [Gemma 4](model:gemma-4) read pictures on a phone[^2607.02770].

### The techniques behind it
**Variable resolution:** cut large pictures into tiles, and add a small overview. **Merging patches:** combine $2\times2$ into one token to save space. **Training with instructions:** questions and answers about pictures, often written by a stronger model. **Thinking with pictures:** enlarge a section, draw lines, look again.

### Weaknesses
| Weakness | Countermeasure |
|---|---|
| Describes what isn't there | Ask: "What do you see exactly? Say if it isn't visible" |
| Counting | Cut into parts, or use a [detector](topic:computer-vision-tasks) |
| "Left", "behind", clocks | Check, ask for coordinates |
| Small print | Higher resolution, a section |
| Figures in charts | Use the original data, if it exists |
| Text in the picture as an order | See [agent security](topic:agent-security) |

### Using them well
Cut to what matters. Put the picture *before* the question. Ask for the passage or the coordinates that prove the answer. And consider what's in the picture: faces, name plates, screens in the background.
# maths
**The matching game (CLIP).** $n$ pictures and $n$ texts with vectors $u_i$, $v_j$ of length 1:

$$
L=-\frac1{2n}\sum_i\left[\log\frac{e^{u_i^\top v_i/\tau}}{\sum_je^{u_i^\top v_j/\tau}}+\log\frac{e^{u_i^\top v_i/\tau}}{\sum_je^{u_j^\top v_i/\tau}}\right]
$$

Each picture has to find its text among all of them, and each text its picture. Guessing gives $\ln n$, which for $n=32{,}768$ is $10.4$.

**SigLIP** asks for every pair individually, "do they belong together, yes or no?", with a sigmoid. It needs no sum over the whole batch and also works with small ones.

**Sorting without training.** For the categories write "a photo of a dog", "a photo of a cat", and choose the text with the highest similarity. With similarities $0.28$ and $0.22$ and $\tau=0.01$:

$$
\frac{e^{28}}{e^{28}+e^{22}}=\sigma(6)=99.8\%
$$

Small differences become a clear decision.

**How many tokens does a page have?** $1{,}036\times1{,}344$ pixels, patches of 14, merged $2\times2$, so $28$ pixels per token:

$$
37\cdot48=1{,}776
$$

A page of text has about 600 tokens as text. As a *picture* it costs three times as much, but keeps tables and layout.
# wrong
> It read the document, so the figures are right.

It read what's *probably* written there. A blurred 3 easily becomes an 8, without any hint of doubt. Always check important figures against the original.
