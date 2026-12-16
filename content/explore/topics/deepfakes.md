# plain
Your phone rings. It's your daughter's voice. She's crying, she's had an accident, she needs money. Only it isn't her. Somebody took twenty seconds from a video and cloned her voice.

We used to say "I'll believe it when I see it". This rule has expired. Faces, voices and whole scenes can be forged today, with little effort.

The most important protection isn't better eyesight. It's a habit: *check by another way*. Hang up and call her on the number you know. Agree a family password. Wherever there's pressure, take time.

And be careful in the other direction too. If anything could be fake, a liar caught on film can simply say: "That was AI."
# how
### What's possible?
| Kind | Needs | More |
|---|---|---|
| **Voice** | Seconds to minutes of recording | [Speech synthesis](topic:text-to-speech) |
| **Swap faces** | A few pictures | Oldest kind |
| **Make lips speak** | A video and new sound | Also used for dubbing |
| **Move a photo** | One picture | [Talking avatars](topic:video-generation) |
| **Invent everything** | Only a sentence | [Image generation](topic:image-generation) |
| **Live in a video call** | Good hardware | Already used for fraud |

A survey explains the techniques and how they're detected[^2004.11138].

### Honest uses
Dubbing films with matching lips, making actors younger *with their consent*, giving a voice back to ill people, protecting witnesses, training videos with avatars ([Synthesia](tool:synthesia), [HeyGen](tool:heygen)). The difference is nearly always the same: **consent** and **labelling**.

### The harm
| Harm | Protection |
|---|---|
| **Fraud with a voice or a video call** | Call back, password, two people for payments |
| **Sexual images without consent**, the most frequent case, almost always against women | Report immediately, removal duties, criminal law. Creating *and* sharing is punishable in many countries, see below |
| **Politics** | First source, fact checkers, wait before sharing |
| **Reputation, blackmail** | Keep evidence, report it, don't pay |
| **Evading identity checks** | Several features, not only the face |

### If it happens to you
```steps
Save: Screenshots, links, times, before it vanishes.
Report: To the platform, with the note "shown without consent".
Get help: Police and advice centres. With intimate pictures, services such as StopNCII block copies across platforms.
Tell: People you trust. The shame belongs to the person who did it.
```

### What the law says, as of December 2026
| Where | Rule |
|---|---|
| **EU** | Systems that make intimate pictures of people without their consent are banned since 2 December 2026. Deepfakes have to be labelled since August 2026. See [AI policy](topic:ai-policy) |
| **USA** | Platforms have to remove intimate pictures shared without consent within 48 hours of a valid request, real or generated. If they don't, you can complain to the [FTC](https://takeitdown.ftc.gov/) (since May 2026) |
| **United Kingdom** | Since [February 2026](https://www.dlapiper.com/en-gb/insights/topics/algorithm-to-advantage/how-the-law-is-catching-up-with-ai-deepfakes) it's a crime even to create such a picture of an adult, or to ask somebody for one |
| **Denmark** | A [bill](https://www.euronews.com/2026/10/08/denmark-introduces-a-bill-protecting-peoples-faces-and-voices-from-deepfakes) of October 2026 would let people forbid realistic imitations of their face and voice. We found no final vote |

### Why can't detection solve the problem?
Detectors look for traces: blinking, pulse, edges, breathing. Every generator learns to avoid the traces that are known. Compression by messengers also wipes them out. On videos from *unknown* generators the success rate drops sharply. More robust are [proof of origin](topic:provenance-watermarks) and asking back.

### Questions that really help
Who's publishing it, and who first? Does anyone reliable confirm it? Is it meant to make me angry or rush me? Is there a longer version?
# maths
**How well do people detect them?** An analysis of many studies finds about 55% right answers. Pure guessing would be 50%. Out of 100 clips that's 5 better than a coin toss.

**What a detector in a network would report.** Among 1 million videos, 1% are forged. The detector recognises 90% and is wrong on 5% of the real ones:

$$
\frac{9{,}000}{9{,}000+49{,}500}=15\%
$$

85 out of 100 reports are wrong, and 1,000 fakes slip through. That's why such systems may only *point out* and not judge.

**Why asking back works.** If a call is faked with probability $p$, and a fraudster can also answer the known number with $q=10^{-4}$, after a successful call back only

$$
\frac{p\,q}{p\,q+(1-p)}
$$

remains. Even with an initial suspicion of $p=50\%$, it's $0.01\%$. No detector comes near that.

**The race.** If the generator is trained against the detector, the optimum is where the detector can only guess:

$$
D^*(x)=\frac{p_{\text{real}}(x)}{p_{\text{real}}(x)+p_{\text{fake}}(x)}\to\frac12
$$

That is the result for [GANs](topic:gans-vaes), the method behind the first deepfakes. It explains why detection from the content alone has no lasting advantage.
# wrong
> I'd notice a deepfake.

Most people think so, and in experiments they do hardly better than chance. Trust a second channel, not your eye.
