# plain
Sound is a wave, a trembling of the air. If you draw it as a picture, with time to the right and pitch upwards, patterns appear. An "s" is a bright cloud at the top, an "o" a few dark bars at the bottom. A trained person can read such pictures.

A computer can learn it too. Then recognising speech is a bit like reading very untidy handwriting.

It sounds simple and occupied research for fifty years. Because people mumble. They speak dialect, talk over one another, swallow endings, and a lorry drives past.

Since about 2022 it has worked astonishingly well in a hundred languages, even on your own phone. Newer systems attempt over a thousand. One odd thing has remained: some models *invent* sentences when nobody's speaking. They're so used to writing text that they can't bear silence.
# how
```steps
Record: Measure the wave 16,000 times a second.
Draw: Every 10 milliseconds, calculate which pitches are how loud. That gives the spectrogram.
Find speech: Cut out silence and noise.
Listen: An encoder turns the picture into vectors.
Write: A decoder produces letters or pieces of words.
Finish: Punctuation, numbers, names, and who spoke.
```

### The kinds
| Kind | How it writes | Good for |
|---|---|---|
| **Hidden Markov models** | Sequences of sounds with probabilities, later with networks[^10.1109/MSP.2012.2205597] | The time before 2015 |
| **CTC** | For every slice a letter or "nothing", then merge | Fast, live |
| **Encoder-decoder** | Writes text while looking back at the sound, like [Whisper](model:whisper)[^2212.04356] | Recordings, many languages |
| **Transducer** | Decides at every moment: write or go on listening | Live on the device |
| **Language model with ears** | Sound goes directly into a language model, as in Qwen3-ASR[^2601.21337] | Context, difficult names, answering in one |

Two important ideas: [wav2vec 2.0](model:wav2vec-2) learned from masses of speech *without* transcripts, so that ten minutes with text were then enough[^2006.11477]. The Conformer combines convolution for sounds with attention for context[^2005.08100]. Both live on: Omnilingual ASR learned this way to cover more than 1,600 languages, over 500 of which no system had served before[^2511.09690].

### Around it
| Task | Meaning | Tool |
|---|---|---|
| **Voice detection** | Is anyone speaking? | [Silero VAD](tool:silero-vad) |
| **Diarisation** | Who speaks when? | [pyannote](tool:pyannote) |
| **Time stamps** | When was each word said? | [WhisperX](tool:whisperx) |
| **Own words** | Product and personal names | Word lists in many services |
| **Translating** | Speak Hindi, read English | Built into Whisper |

### Tools
**On your own computer:** [Whisper](tool:whisper), faster with [faster-whisper](tool:faster-whisper) or [whisper.cpp](tool:whisper-cpp). [FunASR](tool:funasr), [NeMo](tool:nemo) and [SpeechBrain](tool:speechbrain) for building and training, [sherpa-onnx](tool:sherpa-onnx) for devices. **As a service:** [Deepgram](tool:deepgram), [AssemblyAI](tool:assemblyai), [ElevenLabs](tool:elevenlabs).

Whisper is still the best known, but no longer the most accurate open model. As of December 2026 also try [Cohere Transcribe 2](model:cohere-transcribe-2), which by its maker's account makes the fewest mistakes of all open ones and has a small version for devices, and [Qwen3-ASR](model:qwen3-asr-1.7b) for 52 languages and dialects. Both may be used freely (Apache 2.0).

### Getting good results
Use a microphone close to the mouth: this matters more than the model. Separate tracks for each person. Cut out silence beforehand. State the language if you know it. Give a list of names. And test with *your* recordings, including accents: error rates differ a great deal between groups.

### Law and respect
In many countries you may only record conversations with consent. Health and personnel conversations need special protection.
# maths
**Word error rate.** With replaced ($S$), missing ($D$) and inserted ($I$) words, for $N$ words in the original:

$$
\text{WER}=\frac{S+D+I}N
$$

100 words, 3 wrong, 1 missing, 1 too many: 5%. It can exceed 100% if the model invents a great deal.

**How CTC merges.** For every slice there's a character or the blank "–". Then: first merge equal neighbours, then delete blanks.

$$
\text{h h – e l l – l o o}\;\to\;\text{h – e l – l o}\;\to\;\text{hello}
$$

The blank between the two l's is needed, otherwise it would become "helo". Many paths $\pi$ lead to the same text $y$, and their probabilities are added up:

$$
P(y|x)=\sum_{\pi\to y}\prod_tP(\pi_t|x)
$$

Example with two slices and $P(\text{a})=0.6$, $P(\text{–})=0.4$ each: for "a" there are the paths aa, a–, –a with $0.36+0.24+0.24=0.84$.

**How much data?** One slice every 10 ms with 80 pitches (128 in the latest large version). Whisper processes 30 seconds at a time: 3,000 slices, halved by a convolution to 1,500 vectors.

**Speed** is stated as a real-time factor: processing time divided by length. With 0.05, an hour takes three minutes.
# wrong
> 95% correct is almost perfect.

That's a mistake in every twentieth word, and often it's exactly the name, the number or the "not" that matters. Check the important places by listening to them.
