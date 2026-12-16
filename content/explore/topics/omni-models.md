# plain
Imagine a meeting in which one person only hears, another only sees and a third only reads. For everything they have to pass each other notes. Tone of voice? Lost. The raised eyebrow? Nobody writes that down.

For a long time AI assistants were such teams: one program for speech, one for pictures, one for text, linked by written notes.

**Omni models** are *one* person with all the senses. They hear that you're laughing. They look at the sketch while you explain it. They change a picture because you say "a bit friendlier", and they understand what that means.

They aren't automatically better at everything. Those who can do everything are often beaten in a single discipline by a specialist. And the word "omni" also sells well. Sometimes there's still the old team behind it.
# how
### Two ways of building
| | **Connected** | **Grown together** |
|---|---|---|
| Structure | A language model with separate eyes, ears and mouth | Everything becomes tokens in one sequence from the beginning |
| Training | Parts individually, then the connection | Together on mixed data |
| Advantage | Cheaper, parts can be exchanged | Real interplay, mixed output |
| Difficulty | Loses nuances at the joints | Balance, very expensive |
| Examples | Most [vision-language models](topic:vision-language-models) | Chameleon[^2405.09818], [Gemini](model:gemini-1)[^2312.11805], [GPT-4o](model:gpt-4o) |

A third, newer direction leaves out the separate eyes entirely: patches of the picture and pieces of sound go directly into the language model after a single calculation. [Inkling](model:inkling) belongs here.

### Who can do what? As of December 2026
| Model | Takes in | Gives back |
|---|---|---|
| [GPT-6.3 Astra](model:gpt-6.3-astra), OpenAI | Text, pictures, and since this version also [motion and sound](https://openai.com/index/introducing-gpt-6-3-astra/) directly | Text |
| [Gemini Omni](model:gemini-omni), Google | Text, pictures, video, sound | Video with sound, which you can change in conversation |
| [Qwen3.5-Omni](model:qwen3.5-omni-plus), Alibaba[^2604.15804] | Text, pictures, video, over 10 hours of sound | Text and speech |
| [Qwen3-Omni](model:qwen3-omni-30b-a3b), Alibaba | The same four | Text and speech. Open weights |
| [Inkling](model:inkling), Thinking Machines | Text, pictures, sound, video | Text. Open weights |

Notice that none of them gives back everything it takes in. Often a company offers a whole family, and one app switches between its members.

### How everything becomes one sequence
```steps
Text: Pieces of words, as usual.
Picture: Patches, or numbers from a code table.
Sound: Codec tokens, 12 to 75 per second.
Video: Pictures and sound, interleaved in time.
Mark: Special signs say what begins and ends here.
Read: One Transformer works on the whole sequence.
Write: Text directly. Picture and sound through their own small output parts.
```

### The techniques
| Technique | Purpose |
|---|---|
| **Early fusion** | Mix from the first layer |
| **Experts by sense** | Own feed-forward layers for text and image in a common model |
| **Diffusion at the end** | The language model plans the picture, diffusion paints it |
| **Thinker and talker** | One part formulates text, a second one speaks it at the same time |
| **Positions in three dimensions** | Height, width and time for each token |
| **Streaming** | Work in blocks, see [real-time voice](topic:realtime-voice) |

### What it's good for
Conversations in which you show something. Editing pictures in dialogue. Understanding videos with sound. Documents with text, tables and pictures. Helping people who can't see or hear well.

### Check before buying
Ask about each sense separately: can it *read* it? Can it *produce* it? In which languages? How fast? Compare with a specialist for your task. [vLLM Omni](tool:vllm-omni) runs open models of this kind.

### What's difficult in training
One sense learns faster and pushes the others aside. A word and an image patch carry very different amounts of information. And good data in which picture, sound and text really belong together are rare.
# maths
**One sequence, several vocabularies.** Text has 128,000 signs, images 8,192, sound 4,096. Together the output covers

$$
128{,}000+8{,}192+4{,}096=140{,}288
$$

signs, and the same formula $P(x_t|x_{<t})$ applies to all. In a position where a picture is being written, the other signs are masked.

**Who sets the tone?** A picture of 1,024 tokens with a caption of 20 words (27 tokens). Without a correction, the picture makes up

$$
\frac{1{,}024}{1{,}051}=97\%
$$

of the loss. So the parts are weighted:

$$
L=\lambda_TL_{\text{text}}+\lambda_IL_{\text{image}}+\lambda_AL_{\text{audio}}
$$

With $\lambda_I=0.026$, picture and text would contribute equally.

**What an hour costs:**

| | Tokens per second | One hour |
|---|---|---|
| Text, spoken | 4 | 14,400 |
| Sound, 25 per second | 25 | 90,000 |
| Video, 1 picture per second of 256 | 256 | 921,600 |

That's why videos are mostly viewed at one picture per second or fewer. What happens in between isn't seen.

**What's lost in the team.** From sound to text, whatever isn't words disappears: with $S$ = sound, $T$ = transcript, $I(S;Y)\ge I(T;Y)$. No later model can recover from the transcript whether someone was being sarcastic.
# wrong
> Multimodal means it can also produce everything it can read.

Reading and producing are separate abilities. Many models understand pictures and can't paint any. Look up input and output individually.
