# plain
You describe a scene to an illustrator: "A fox in a raincoat waits at the bus stop, evening, rain, warm light." They draw it. You say: "The lamp further to the left", and they change only that.

In 2021 AI pictures were small, blurred curiosities. Today you can hardly tell them from photographs, and they can even spell the sign at the bus stop.

A sentence is a blunt tool, though. "Somewhat further left" is hard to put into words. That's why good systems understand more than text: a sketch, a pose, a photo of your dog, a mask over the area that's to be changed.

And it raises questions that technology doesn't answer. Whose style is this? May I put this person in a picture? And does the viewer know that it never happened?
# how
```steps
Read: A text encoder turns the description into vectors.
Start: A small block of random noise in the compressed space.
Clear: A Transformer removes noise over 4 to 50 steps and looks at the text each time.
Unpack: A decoder turns it into pixels.
Improve: Enlarge, correct, check for forbidden content.
```

### Two schools
| | **Diffusion** | **Language model** |
|---|---|---|
| How | All at once, from noise | Image pieces as tokens, often refined by diffusion |
| Strength | Beauty, control, open models | Text in the picture, following instructions, changing in conversation |
| Examples | [Stable Diffusion](model:stable-diffusion)[^2112.10752], [FLUX](tool:flux), [Qwen-Image](model:qwen-image-2.1) | Images in [ChatGPT](tool:chatgpt) and [Gemini](tool:gemini-app) |

The pioneers were [DALL·E](model:dall-e)[^2102.12092], DALL·E 2[^2204.06125] and Imagen, which showed how much a good text encoder matters[^2205.11487]. The U-Net of the early days was replaced by the Transformer[^2212.09748]. OpenAI switched off DALL·E 2 and 3 for developers in [May 2026](https://developers.openai.com/api/docs/deprecations).

### Models to know, as of December 2026
| Model | Access | Good to know |
|---|---|---|
| [ChatGPT Images 2.5](model:chatgpt-images-2.5), OpenAI | In ChatGPT and by API | You can sketch, or put a comment on the spot that should change |
| [Nano Banana 2.1](model:gemini-3.6-flash-image-nano-banana-2.1), Google | In Gemini and by API | Built on the Gemini language model |
| [Midjourney V9](model:midjourney-v9) | Service | Since 9 December. Follows long descriptions more closely than before |
| [FLUX 3 Image Klein](model:flux-3-image-klein), Black Forest Labs | Open weights, own licence | Only 5.6 billion parameters, up to 10 reference pictures |
| [Qwen-Image-2.1](model:qwen-image-2.1), Alibaba | Open weights, licence for research | 7 billion parameters, also makes transparent pictures |

Two trends stand out. Making and changing pictures now happen in the *same* model. And some models can think first: they plan the picture before they paint it.

### Control
| Technique | What it does |
|---|---|
| **ControlNet** | Specify edges, pose or depth[^2302.05543] |
| **IP-Adapter** | Use a picture as a description[^2308.06721] |
| **DreamBooth** | Teach it a particular subject from 3 to 5 photos[^2208.12242] |
| **Textual inversion** | One new "word" for a style[^2208.01618] |
| **[LoRA](topic:lora)** | A small add-on file for a style or figure |
| **Inpainting, outpainting** | Change one area, extend the edge |
| **Editing by instruction** | "Make it winter" |
| **Several references** | This person, that jacket, in this room |
| **Upscaling** | Add details |

### Writing a good description
Subject, what it's doing, surroundings, light, picture section, medium. Concrete beats many adjectives: "low evening sun from the left" in place of "beautiful, stunning, 8k". Put text that should appear in the picture in quotation marks. Change one thing at a time, and keep the random number (seed) for that.

### Tools
| For | Tools |
|---|---|
| **Simply use** | [Midjourney](tool:midjourney), [Ideogram](tool:ideogram) (text), [Adobe Firefly](tool:adobe-firefly), [Krea](tool:krea), [Leonardo](tool:leonardo-ai) |
| **On your own computer** | [ComfyUI](tool:comfyui) (full control), [InvokeAI](tool:invokeai), [Fooocus](tool:fooocus) (simple) |
| **In a program** | [Diffusers](tool:diffusers), [fal](tool:fal), [Replicate](tool:replicate) |

### Limits and responsibility
Exact numbers of things, "left of" and "behind", and long texts still go wrong now and then. Don't make pictures of real people without their consent. Label what could be mistaken for a photo, see [provenance](topic:provenance-watermarks) and [deepfakes](topic:deepfakes).
# maths
**Why compress first.** A picture with $1024\times1024$ pixels and 3 colours has 3.1 million numbers. A VAE reduces it to $128\times128$ places with 16 channels:

$$
\frac{1024^2\cdot3}{128^2\cdot16}=\frac{3{,}145{,}728}{262{,}144}=12
$$

times fewer. The Transformer then combines $2\times2$ places into one token: $64^2=4{,}096$ tokens. At pixel level it would be a million, and [attention](topic:attention) would cost 65,000 times as much.

**How text gets in.** In cross-attention the questions come from the picture, and keys and values from the text:

$$
\text{softmax}\Big(\frac{Q_{\text{image}}K_{\text{text}}^\top}{\sqrt d}\Big)V_{\text{text}}
$$

Each place in the picture asks: "Which word concerns me?" Newer models put image and text tokens into *one* sequence, so that the text can adapt to the picture as well.

**ControlNet** copies half of the network and connects the copy through layers that start at zero:

$$
y=F(x)+Z\big(F'(x+Z'(c))\big),\qquad Z=Z'=0\text{ at the start}
$$

At first nothing at all changes. Then the control $c$ is faded in gradually, without damaging the finished model.

**What guidance costs:** every step calculates twice, with and without text. 28 steps become 56 passes. Distilled guidance saves half.
# wrong
> A longer description makes a better picture.

Subject, surroundings, light and composition make it better. A heap of adjectives dilutes them. Say what you see, not how great it should be.
