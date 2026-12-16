# plain
"Please. Mind. The. Gap." The voices of former times were glued together from recorded scraps, and they sounded like it.

Today a model has listened to thousands of hours of speech and learned *how* people speak: where they breathe, when the voice goes up, how a question sounds. It reads your text in this manner. It's hard to tell that nobody was in the studio.

That has wonderful sides. Books for people who can't see. A voice for those who lost theirs through illness. Learning materials in small languages.

And one uncomfortable side: to imitate a *particular* voice, a few seconds of recording are enough today. The call "Mum, I need money" can come from a machine. A voice is no longer proof of who's speaking. It's a good idea to agree on a code word within the family.
# how
```steps
Prepare: Write out numbers, dates and abbreviations. "Dr." becomes "Doctor".
Sounds: Turn letters into pronunciation, at least for names.
Plan: Melody, pauses, emphasis, emotion.
Generate: A spectrogram or sound tokens.
Vocoder: Turn it into an audible wave.
```

### The generations
| Generation | Idea |
|---|---|
| **Joining** | Cut up recordings and put them together |
| **[WaveNet](model:wavenet)** (2016) | Predict each of 16,000 sound values per second[^1609.03499]. Natural and very slow |
| **Tacotron 2** (2017) | Text → spectrogram → wave[^1712.05884] |
| **All at once** (FastSpeech, VITS) | Not one after the other, so fast |
| **Codec language model** ([VALL-E](model:vall-e), 2023) | Sound becomes tokens, a language model continues them. Copies a voice from 3 seconds[^2301.02111] |
| **[Flow matching](topic:flow-matching)** | From noise to the spectrogram in a few steps |
| **Small and good** ([Kokoro](model:kokoro)) | 82 million parameters, runs anywhere |
| **Voices by description** (Qwen3-TTS, 2026) | "An older man, calm, slightly hoarse": a new voice that belongs to nobody. Also starts speaking after a tenth of a second[^2601.15621] |

### What can be controlled?
Voice, pace, language, pronunciation of individual words, emotion by description ("tired, but friendly") or by marks such as `[laughs]`, and conversations between several people.

### Voice cloning: the rules
1. Only with **documented consent** from the person whose voice it is.
2. Purpose and duration written down, with the right to withdraw.
3. Labelling and, if available, a [watermark](topic:provenance-watermarks). OpenAI, for example, has [marked generated speech](https://openai.com/index/advancing-content-provenance/) since July 2026.
4. Never use it to prove somebody's identity.

Many places have laws on this, see [deepfakes](topic:deepfakes). For deception there are penalties everywhere.

### Tools
| | |
|---|---|
| **Small, on your own computer** | [Piper](tool:piper), [Kokoro](tool:kokoro-tts), [sherpa-onnx](tool:sherpa-onnx) |
| **Open with cloning** | [CosyVoice](tool:cosyvoice), [GPT-SoVITS](tool:gpt-sovits), [IndexTTS](tool:index-tts), [VoxCPM](tool:voxcpm), [Qwen3-TTS](model:qwen3-tts-1.7b). Check each licence |
| **As a service** | [ElevenLabs](tool:elevenlabs), [Cartesia](tool:cartesia), [Deepgram](tool:deepgram) |
| **Training** | [NeMo](tool:nemo) |

### Getting good results
Write for the ear: short sentences, no brackets. Build in pauses with punctuation. Spell difficult names phonetically. Generate long texts in paragraphs, with the same settings. And listen to everything before you publish it: numbers and names are the usual pitfalls.

For conversations, where every tenth of a second counts, see [real-time voice](topic:realtime-voice).
# maths
**How much sound is that?** 24,000 values per second of 16 bits are 384 kilobits. A codec makes 75 blocks per second out of it, each with 8 numbers of 10 bits:

$$
75\cdot8\cdot10=6{,}000\text{ bits per second}
$$

64 times less. For a language model that's 600 tokens per second of speech, against about 4 for the same content as text. Newer codecs save more: with 12.5 blocks of 16 numbers, as in Qwen3-TTS, it's 200.

**Coarse to fine.** The 8 numbers come from *residual* quantisation: the first describes the sound roughly, each further one the remaining error:

$$
\hat z=c_1+c_2+\dots+c_8,\qquad c_k\approx z-\sum_{j<k}c_j
$$

If each stage halves the error, after 8 stages $2^{-8}=0.4\%$ is left.

**WaveNet's long memory** without much computation: convolutions with growing gaps 1, 2, 4, …, 512. Ten layers see

$$
1+(1+2+4+\dots+512)=1{,}024
$$

values back, at 16,000 values per second only 64 ms. With three such blocks it's 192 ms.

**Fast enough?** The real-time factor $\frac{\text{time taken}}{\text{length}}$ must be below 1. The first WaveNet was at about 50: one second of speech took nearly a minute. A year later a new version was [1,000 times faster](https://deepmind.google/blog/wavenet-launches-in-the-google-assistant/). Today's models are below 0.1.

**Quality** is judged by people from 1 to 5 (*mean opinion score*). Good systems are at around 4.5, real recordings likewise. The scale no longer tells them apart, so comparisons in pairs are used.
# wrong
> To copy a voice you need hours of recordings.

A few seconds can be enough. That's why you should no longer rely on a familiar voice on the phone, but call back.
