# plain
Anyone who buys a used car doesn't look only at the photo. They want to see the papers, the service book, and a glance under the bonnet.

There are over three million AI models to download freely on the internet. Most are on one platform, **Hugging Face**, a sort of library where anyone can put a book on the shelf. There you'll find masterpieces, unfinished experiments, copies with a new name and, occasionally, something harmful.

So it pays to know how to look. What do the parts of the file name mean? Who published it? What was it trained with? And above all, what does the licence say? "Free to download" doesn't mean "free to use in my shop".

It isn't difficult. You need five minutes and know what to look out for.
# how
### What's in a model repository?
| File | Content |
|---|---|
| **README (model card)** | What for, trained on what, limits, results[^1810.03993] |
| **LICENSE** | What you may do |
| **config.json** | Structure: layers, width, number of heads |
| **tokenizer.json** | The [vocabulary](topic:tokenization) |
| **chat_template** | How conversations are written |
| **\*.safetensors** | The weights, often in many parts |
| **generation_config.json** | Recommended settings |

### File formats
| Format | For | Safe? |
|---|---|---|
| **[safetensors](tool:safetensors)** | The standard for weights | Yes, contains only numbers |
| **pickle, .bin, .pt** | Older PyTorch files | **No.** Can run programs when opened. New versions of PyTorch block this unless told otherwise |
| **[GGUF](tool:gguf)** | Quantised model in one file, for [llama.cpp](tool:llama-cpp) | Largely |
| **[ONNX](tool:onnx)** | Exchange between systems | Largely |
| **MLX** | Apple chips | Yes, uses safetensors |

[Netron](tool:netron) shows the structure of a model as a picture.

### Reading the name
`Llama-3.1-8B-Instruct-AWQ`: family, version, 8 billion parameters, trained for instructions, [quantised](topic:quantization) with AWQ. *Base* continues text, *Instruct* or *it* answers, *Thinking* reasons, *Distill* learned from a larger one. "A3B" after a number means 3 billion active parameters in an [expert model](topic:mixture-of-experts).

### Licences
| Kind | Examples | In brief |
|---|---|---|
| **Free** | Apache 2.0, MIT. [Gemma 4](model:gemma-4) too, unlike earlier Gemmas | Use, change, sell. Keep the notice |
| **With conditions** | Llama licence, older Gemma terms | Upper limit on users, name requirement, forbidden uses |
| **Non-commercial** | CC BY-NC | Research and private only |
| **None given** | | Strictly speaking you may do nothing |

Also ask: may *outputs* be used to train other models? Does the licence of the data apply too? "Open weights" isn't the same as [open source](topic:fully-open-models).

### A check in five minutes
```steps
Publisher: Is it the maker's official account? Check the spelling.
Card: Are there details on the training, limits and tests?
Licence: Does it fit my purpose?
Files: safetensors or GGUF, no unknown programs.
Traces: Downloads, discussions, date of the last change.
```

Leave the setting `trust_remote_code` switched off unless you've read the code. It runs a stranger's program on your computer.

### Who owns the library?
NVIDIA signed an agreement in September 2026 to buy Hugging Face. The deal isn't complete. According to the [notice to investors](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000078/nvda-20260902.htm), that's expected in the first half of 2027. NVIDIA has promised to keep the platform open, also for the chips of its rivals. The makers of llama.cpp and GGUF [joined Hugging Face](https://huggingface.co/blog/ggml-joins-hf) in February 2026. If you depend on a model, keep a copy of the files and the licence.

### Where else?
[ModelScope](tool:modelscope) is the Chinese counterpart, [Kaggle](tool:kaggle) has models and data sets, and the [Ollama](tool:ollama) library offers finished downloads. Data sets are loaded with [Datasets](tool:hf-datasets).
# maths
**From the number of parameters to the file size:**

$$
\text{bytes}=N\cdot\frac{\text{bits}}{8}
$$

8 billion in bfloat16 are 16 GB, usually in four parts of about 4 to 5 GB. If a "70B" repository contains only 35 GB, it's quantised to 4 bits, whatever the name says.

**Counting from config.json.** A typical model with $L=32$ layers, width $d=4096$, 32 heads, 8 key groups, inner width $f=14{,}336$ and a vocabulary of $V=128{,}256$:

| Part | Formula | Millions |
|---|---|---|
| Attention per layer | $2d^2+2d\cdot1024$ | 41.9 |
| Feed-forward per layer | $3\,d\,f$ | 176.2 |
| All layers | $32\cdot218.1$ | 6,979 |
| Input and output tables | $2\,V\,d$ | 1,051 |
| **Total** | | **8,030** |

So 8 billion. You can check the maker's statement with five numbers.

**Is the file genuine?** Compare the checksum. SHA-256 has $2^{256}\approx10^{77}$ possible values, and one changed bit changes about half of the 256 bits. If it matches, the file is identical to the one published. It doesn't say whether the *publisher* is trustworthy.
# wrong
> If I can download it, I may use it in my product.

The licence decides that. Some permit only research, others demand that you name the source or limit the number of users.
