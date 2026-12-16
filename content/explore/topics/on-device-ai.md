# plain
A dictionary in your pocket also works in a tunnel. It answers at once, costs nothing per look-up, and nobody learns which word you searched for.

AI can live in your pocket too. Your phone recognises faces in photos, transcribes speech and suggests words, all without the internet. Meanwhile entire chat models fit on a laptop, and small ones on a good phone.

The reasons are practical: privacy, speed, no bill per question, and it works on a plane.

The price is size. What runs in your pocket is a tenth or a hundredth as large as the models in data centres. For summarising, sorting, translating and simple questions that's enough. For difficult thinking you'll still want to ask the big one.
# how
### What fits where?
| Device | Sensible size | Typical |
|---|---|---|
| Sensor, watch | Millions of parameters | Wake word, movement |
| Phone | 1 to 4 billion, 4 bits | Summaries, rewriting, dictation |
| Laptop with 16 GB | 7 to 14 billion, 4 bits | Chat, simple programming |
| Computer with 64 to 128 GB of shared memory | 30 to 120 billion, best with [experts](topic:mixture-of-experts) | Nearly everything, at a moderate pace |
| Browser | Up to a few billion | Demos, private tools |

### The techniques
- **[Quantisation](topic:quantization)** to 4 bits is the standard.
- **[Small models](topic:small-models)** built for it, with shared layers and narrow, deep networks[^2402.14905].
- **Experts:** many parameters in memory, few read per word.
- **Loading from storage:** keep only the needed parts in memory[^2312.11514].
- **Hot and cold units:** the often-used ones on the graphics chip, the rest on the processor[^2312.12456].
- **[LoRA](topic:lora) notes:** one base model, a small add-on per task.
- **Short prompts,** because reading long ones takes long on small devices.

### The tools
| Where | Tool |
|---|---|
| Everywhere | [llama.cpp](tool:llama-cpp), [ONNX Runtime](tool:onnx-runtime), [MLC LLM](tool:mlc-llm) |
| Apple | [Core ML](tool:core-ml), and since iOS 27 and macOS 27 also [Core AI](https://developer.apple.com/core-ai/) |
| Android | [LiteRT](tool:litert), [ExecuTorch](tool:executorch), [ncnn](tool:ncnn) |
| Intel | [OpenVINO](tool:openvino) |
| Browser | [Transformers.js](tool:transformers-js), [WebLLM](tool:web-llm) |
| Camera, gestures | [MediaPipe](tool:mediapipe) |
| Speech | [whisper.cpp](tool:whisper-cpp), [sherpa-onnx](tool:sherpa-onnx), [Piper](tool:piper) |

To try it out on a computer, see [running models locally](topic:running-models-locally).

### Built in already
Often an app needn't bring a model at all. Apple's systems, newer Android phones, Chrome and some Windows computers contain one, and apps may use it without a download of their own. See [small models](topic:small-models), [ML Kit](https://developers.google.com/ml-kit/genai) for Android and [Windows AI](https://learn.microsoft.com/en-us/windows/ai/overview). The price: you can't choose the model, and it changes with the system.

### Both together
A common design: the device does the simple and the private, and asks a large model only when necessary and with consent. A small [router](topic:model-gateways) decides.

### Limits
Heat makes phones slow after a minute or two. The battery suffers. Models take up gigabytes, and updates have to be downloaded. And you support a thousand different devices.
# maths
**The pace** is set by memory, as with every [inference](topic:inference):

$$
\text{tokens/s}\le\frac{W}{\text{bytes per token}}
$$

| Device | $W$ in GB/s, roughly | 3 B, 4 bits (1.7 GB) | 8 B, 4 bits (4.5 GB) |
|---|---|---|---|
| Phone | 60 | 35 | 13 |
| Laptop | 120 | 71 | 27 |
| Computer with wide shared memory | 400 | 235 | 89 |
| Graphics card | 1,000 | 588 | 222 |

These are upper limits. Half to three quarters is realistic.

**Why experts suit such devices.** A model with 30 billion parameters, of which 3 billion are active, needs $30\cdot0.56=17$ GB of space but reads only $1.7$ GB per word. So it writes at the pace of a 3-billion model.

**What the battery allows.** A phone battery holds about 15 Wh. If the chip draws 5 watts while writing, that's three hours of continuous writing. At 20 tokens per second:

$$
\frac{5\text{ W}}{20\text{ /s}}=0.25\text{ joules per token}
$$

An answer of 300 tokens costs 75 joules, or $0.14\%$ of the battery. Occasional questions don't matter, constant background work does.
# wrong
> Local means secure.

The question doesn't leave the device. But the app around it can send data, store logs in the open or run commands. Local is a good start, not a proof.
