# plain
People answer incredibly quickly. Between two sentences in a conversation there's often only a fifth of a second. We don't wait for the other to finish. We *guess* when they'll finish. And now and then we interrupt them or murmur "mm-hm".

For machines that's the yardstick, and it's a cruel one. Think for two seconds, and the conversation is dead. Start talking too early, and it's annoying. Don't stop when interrupted, and people hang up.

For a long time three programs worked one after another: listen, think, speak. Newer models do it all in one. They hear not only *what* you say but also that you sound tired. And some can listen while speaking.

The technology is good enough that you may not notice who you're talking to. That's why many places require it to be said.
# how
### Two ways of building
| | **Chain** | **All in one** |
|---|---|---|
| Structure | [Recognise](topic:speech-to-text) → language model → [speak](topic:text-to-speech) | Sound in, sound out |
| Delay | 0.6 to 1.5 s | 0.2 to 0.5 s |
| Tone, laughter, hesitation | Lost | Kept |
| Looking inside, checking, changing parts | Easy | Difficult |
| [Tools](topic:tool-calling), difficult tasks | Very good | Catching up |
| Examples | Most phone assistants | [GPT-4o](model:gpt-4o) in 2024, [Moshi](model:moshi)[^2410.00037], [GPT-Live](model:gpt-live-1.1) |

**Full duplex** means listening and speaking at the same time. Otherwise it's like a two-way radio. Moshi showed it openly in 2024. Since July 2026 it's everyday technology: [GPT-Live](https://openai.com/index/introducing-gpt-live/), the voice in [ChatGPT](tool:chatgpt), murmurs "mhm" while you talk, waits when you think, and passes difficult questions to a larger model without falling silent.

The next step is to add the eyes. [Interaction models](https://thinkingmachines.ai/blog/interaction-models/), shown as research in May 2026, take in sound, video and text all the time, and speak up by themselves when they notice something.

### What a conversation needs
```steps
Hear: Filter out noise and your own echo.
Detect voice: Is someone speaking, or is it the radio?
Detect the end: Is that a pause for thought, or are they finished?
Answer: Begin with the first words while the rest is still being worked out.
Interrupt: Stop at once when the person talks over you, and remember how far you got.
Bridge: "One moment, I'll look that up", if it takes longer.
```

### The techniques
| Technique | Purpose |
|---|---|
| **Everything streaming** | Each part begins before the previous one is finished |
| **Detecting the end by meaning** | "I'd like to…" isn't a finished sentence, even after a second of silence |
| **Guessing ahead** | Prepare the answer before it's certain that the person has finished |
| **Small sound tokens** | Codecs such as EnCodec[^2210.13438] |
| **WebRTC** | Transmission that copes with poor networks |
| **Fast and slow brain** | A small model talks, a large one thinks in the background |

### Tools
| For | Tools |
|---|---|
| **Open frameworks** | [LiveKit Agents](tool:livekit-agents), [Pipecat](tool:pipecat) |
| **Telephone as a service** | [Vapi](tool:vapi), [Retell](tool:retell) |
| **Clicked together** | [Voiceflow](tool:voiceflow), [ElevenLabs](tool:elevenlabs) |
| **Voice detection** | [Silero VAD](tool:silero-vad) |

### Writing for the ear
Short sentences. One question at a time. Never read out lists of five. Repeat numbers: "That was seven, three, nine, right?" Always offer a way to a person. And say at the start that it's an AI. In the EU that has been a duty since August 2026 wherever it isn't obvious, see [AI policy](topic:ai-policy).

### Testing
Not only whether the answers are right. Also: delay for the slowest 5%, how often it interrupts, how quickly it stops, behaviour with noise, accent and silence. Test on a real telephone line.
# maths
**The budget for delay** of a chain:

| Step | ms |
|---|---|
| Detect the end of speech | 200 |
| Finish recognising | 100 |
| First words of the model | 300 |
| First sound | 150 |
| Network | 100 |
| **Total** | **850** |

Without streaming you'd have to wait for the *complete* answer: 60 words at 50 tokens per second take another 1.6 s, plus generating the whole sound.

**The dilemma of the pause.** Wait for $\tau$ ms of silence before answering. Let pauses for thought within a sentence be exponentially distributed with a mean of 400 ms. Then you interrupt someone by mistake with

$$
P(\text{pause}>\tau)=e^{-\tau/400}
$$

| $\tau$ | 200 | 500 | 1,000 |
|---|---|---|---|
| Interrupts wrongly | 61% | 29% | 8% |
| Additional wait | 0.2 s | 0.5 s | 1.0 s |

No value is good. That's why the *meaning* has to be taken into account: if the sentence is grammatically finished, 200 ms are enough, otherwise 1,500.

**What guessing ahead brings.** Begin after 200 ms, and throw it away if the person goes on speaking (here 61%). With real ends of turn you save the rest of the waiting time, and the price is 0.61 extra calculations per pause.

**Full duplex** predicts two streams in every step of 80 ms, its own and the other person's. That's 12.5 steps per second, and each has to be finished within 80 ms.
# wrong
> The faster, the better.

Knowing when *not* to speak matters just as much. An assistant that cuts people off isn't quick. It's rude.
