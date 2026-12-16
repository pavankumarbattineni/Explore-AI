# plain
Draw a flip book. On every page the hero must have the same face. The cup mustn't jump from one hand to the other. And when the ball leaves the hand it has to *fall*.

This is why video is so much harder than a single picture. Every page can be beautiful in itself, and the film still falls apart.

The solution was to stop drawing page after page. Today's models treat the whole clip as *one* block of space and time and work on all the pages at once. Then the third page already knows what will happen on the last.

Since 2024 the results have been startling. By now most of them come with matching sound. The limits lie in length and in the story. Half a minute in one go is possible, ten minutes are still craftsmanship with many cuts.
# how
```steps
Compress: A video VAE shrinks the clip in height, width and time.
Cut: The block is divided into small cubes, each is a token.
Add noise: Start with random noise in this space.
Clear: A Transformer looks at all the cubes together and removes noise.
Unpack: The decoder makes frames, and often sound, from it.
```

The idea of carrying diffusion over to video was published in 2022[^2204.03458]. [Sora](model:sora) showed in 2024 how far you get with sheer size. OpenAI has since [given it up](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation): the app closed in April 2026, the interface for developers in September.

### What can go in?
Text, a first frame, a first *and* last frame, reference pictures of people and objects, a camera movement, an existing video that's to be changed, sound for lip movements, or a pose.

### The important techniques
| Technique | Idea |
|---|---|
| **Attention over space and time** | Everything sees everything. Best quality, expensive |
| **Separately** | First within a frame, then along time. Cheaper |
| **Causal** | Only look back, so it can go on for as long as you like and live |
| **Sliding extension** | Continue from the last frames |
| **Distilling** | A few steps in place of 50 |
| **Sound as well** | Both in the same model, so that steps and footfall match |
| **Reward** | Fine-tuning by human preferences |
| **Changing by instruction** | "Make it rain", without starting again |

### The models, as of December 2026
| With open weights | Good to know |
|---|---|
| [LTX-2.5](model:ltx-2.5), [Lightricks](tool:ltx-video) | With sound. Own licence |
| [MiniMax H3](model:minimax-h3) | Up to 15 seconds with stereo sound. Own licence |
| [Kandinsky 6.0](model:kandinsky-6.0-video-pro) | With sound. MIT licence |
| [Wan](model:wan-2.1)[^2503.20314], Alibaba | Version 2.2 is open. We found no weights for the main models after it |
| HunyuanVideo[^2412.03603], Tencent | Version 1.5 is small enough for a good graphics card |

| Only as a service | Good to know |
|---|---|
| [Seedance 2.5](model:seedance-2.5), ByteDance, after [2.0](model:seedance-2)[^2604.14148] | Up to 30 seconds in one go, can be extended twice |
| [Kling 4.0](model:kling-4.0), [Kuaishou](tool:kling) | Up to [30 seconds](https://kling.ai/blog/kling-4-vs-3) in one go |
| [Gemini Omni](model:gemini-omni) and [Veo](model:veo-3.1), Google | Omni changes a video step by step in conversation |
| [Runway](tool:runway), [Luma](tool:luma), [Pika](tool:pika), [Hailuo](tool:hailuo) | Work surfaces with models of their own, some also with other makers' |

**Programs to work with:** [Google Flow](tool:google-flow) for whole scenes, [ComfyUI](tool:comfyui) for full control. **Speaking avatars:** [HeyGen](tool:heygen), [Synthesia](tool:synthesia).

### What's new
**Live:** models that react to your input while the picture is running[^2612.05429]. **As a renderer:** coarse 3D scenes are handed to a video model, which makes a realistic picture from them[^2612.02428]. From both there's a path to [world models](topic:world-models).

### Working with it
Plan in shots of 3 to 8 seconds. First make a good still picture, then set it in motion: that's cheaper and easier to control. Describe *movement* and camera, not only the scene. Use reference pictures for people who recur. And allow for many attempts.

### Responsibility
Don't put real people into scenes without consent. Label it. See [deepfakes](topic:deepfakes).
# maths
**How large is a clip?** 5 seconds, 24 frames per second, 720p: 121 frames of $1280\times720$. Compressed 4 times in time and $8\times8$ in space:

$$
31\cdot90\cdot160=446{,}400\text{ places}
$$

With $2\times2$ places per token, 111,600 tokens. A picture of the same size has 3,600.

**What attention costs:** it grows with the square.

| | Comparisons |
|---|---|
| Everything with everything | $111{,}600^2=1.2\times10^{10}$ |
| First space, then time | $111{,}600\cdot(3{,}600+31)=4.1\times10^{8}$ |

The separated version is 31 times cheaper, but movement and shape are treated separately, and things get distorted more easily.

**Twice as long** means twice as many tokens and, with full attention, four times the work. From 5 to 60 seconds it would be 144 times. That's why long videos are put together in pieces.

**Small errors add up** when extending. If identity is kept with similarity $0.98$ per section, after 12 sections it's only $0.98^{12}=0.78$. Remedy: give the *first* frame as a reference every time, and not only the last ones.

**Live** means that a frame must be finished in $\frac1{24}\text{ s}=42$ ms. At 50 steps of 100 ms each it would be 5 s per block. Only with a few steps and causal attention does it work.
# wrong
> The model understands physics.

It predicts what things *usually* look like. With familiar processes that's often right. With unusual ones, water flows upwards or a glass passes through a table.
