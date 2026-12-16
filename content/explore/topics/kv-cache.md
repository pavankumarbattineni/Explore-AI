# plain
A language model writes one token at a time, and each new token looks back at everything before it. Done naively, that means rereading the whole conversation for every single token.

You would not do that. When you add a sentence to a letter, you remember what you wrote. The model does the same: it keeps its notes on each earlier token and only does the work for the new one. These notes are the **KV cache**.

The catch is space. Every token leaves notes in every layer, so a long conversation can fill more memory than the model itself. Much of the engineering behind [ChatGPT](tool:chatgpt), [Claude](tool:claude-app) and others is about storing, sharing and shrinking these notes.

It also explains a price you may have seen. If two requests begin with the same text, the notes for that part can be reused. Providers call this **prompt caching** and usually charge less for it.
# how
In [attention](topic:attention), each token needs the keys and values of all earlier tokens. Those do not change once computed, because later tokens cannot influence earlier ones. So they are kept.

- **Prefill:** the prompt is read in one parallel pass, and the cache is filled.
- **Decode:** for each new token, compute one query, key and value, compare the query with all cached keys, and add the new pair to the cache.

```lab
kv-cache
```

### Making it smaller
| Idea | How | Seen in |
|---|---|---|
| Share keys and values between heads (GQA) | Groups of query heads use one set | [Llama 3](model:llama-3), many others |
| Compress them (MLA) | Store a short vector and expand it when needed | [DeepSeek-V2](model:deepseek-v2), [GLM-5](model:glm-5) |
| Join neighbouring tokens | One entry for several tokens | [DeepSeek-V4](model:deepseek-v4-pro) |
| Share between layers | Several layers read the same notes | [Gemma 4](model:gemma-4), [DeepSeek-V4.1-Flash](model:deepseek-v4.1-flash) |
| Use fewer layers with a list | The others keep a [summary of fixed size](topic:state-space-models) | [Nemotron 3](model:nemotron-3-ultra), [Kimi K3](model:kimi-k3), [Qwen4](model:qwen4-35b) |
| Lower precision | 8 or 4 bits per number | Serving engines. DeepSeek-V4.1-Flash was trained for 4 bits |
| Keep a window | Forget, or store elsewhere, what is far back | Long-context models |

### Using it better
[vLLM](tool:vllm) stores the cache in small pages, like an operating system, so little memory is wasted[^2309.06180]. [SGLang](tool:sglang) keeps a tree of shared beginnings and reuses them between requests. [LMCache](tool:lmcache) and [Mooncake](tool:mooncake) move older parts to cheaper memory.

### The techniques at a glance
| Aim | Techniques |
|---|---|
| **Fewer numbers per token** | MQA, GQA, MLA, fewer layers with a cache of their own |
| **Fewer tokens** | Sliding window, dropping unimportant tokens (H2O, SnapKV), keeping the first ones (StreamingLLM) |
| **Fewer bits** | Cache [quantization](topic:quantization) in 8, 4 or 2 bits |
| **Less waste** | Pages instead of one large block |
| **Reuse** | Shared beginnings, caches kept between requests |
| **Another place** | Main memory, disk, other machines |
| **Separate** | One machine reads the prompt, another writes the answer, see [serving at scale](topic:serving-systems) |

### For people who write prompts
Reuse works only for an identical *beginning*. Put fixed instructions first and changing details last. A timestamp in the first line makes every request new.
# maths
Two tensors (K and V) for each layer, each key-value head, each token and each request:

$$
\text{bytes}=2\cdot L\cdot n_{kv}\cdot d_{head}\cdot T\cdot B\cdot b
$$

with $L$ layers, $n_{kv}$ key-value heads of size $d_{head}$, $T$ tokens, $B$ requests and $b$ bytes per number.

**Worked example.** $L=32$, $n_{kv}=8$, $d_{head}=128$, $T=131{,}072$, $B=1$, $b=2$:

$$
2\cdot32\cdot8\cdot128\cdot131{,}072\cdot2=17{,}179{,}869{,}184\ \text{bytes}=16\ \text{GiB}
$$

That is 128 KiB per token. With 32 key-value heads, so without sharing, it is 64 GiB for the same single request. The model's own weights, 8 billion at 2 bytes, take about 15 GiB.

**How far it has shrunk.** DeepSeek-V4.1-Flash, a much larger model, reports 890 bytes per token for the part that grows with the text[^2609.19969]. That is about 147 times less than the 131,072 bytes above. Its makers put it at 437 times less than in their own first model.

**What it saves.** Without a cache, writing $n$ tokens processes $1+2+\dots+n=\frac{n(n+1)}{2}$ positions. With it, $n$. For $n=1000$ that is 500,500 against 1,000.

**What it does not save.** Each new query is still compared with all earlier keys, so a step costs $O(T)$, and the cache must be read from memory every time. That is why memory bandwidth, not arithmetic, often limits the speed of decoding.
# wrong
> Prompt caching stores my earlier answers and returns them.

It stores the model's internal notes on the *beginning of the prompt*. The answer is still written fresh each time.
