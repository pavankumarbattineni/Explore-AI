# plain
A tennis player doesn't first calculate the path of the ball, then plan the step, and then give the arm its orders. Seeing ahead and moving are *one* skill. They see the ball coming, and their body already knows.

With robots these are usually separate worlds. One model understands the picture and outputs movements. Another predicts how the scene will go on. **World-action models** bring both together: *one* network imagines the next second and, at the same time, the movement that leads to it.

The attraction lies in the practice material. Video without a robot exists in unimaginable quantities: people cooking, balls rolling, doors opening. From it a network learns how the world behaves. Then only a little robot data is needed to show which movement belongs to it.

It's a very young field. The ideas are convincing, the proof is still thin.
# how
### Compared with its neighbours
| | Sees | Predicts | Outputs |
|---|---|---|---|
| **[VLA](topic:robotics-vla)** | Picture and instruction | | Movement |
| **[World model](topic:world-models)** | Picture and action | Next pictures | |
| **World-action model** | Picture and instruction | Next pictures | Movement |

### Ways of building
| Way | Idea |
|---|---|
| **First picture, then movement** | Generate a short video of success, then read off which movement would lead to it |
| **Both together** | Remove noise from picture and movement in *one* process |
| **Predicting only in training** | The future serves as an exercise. In use only the movement is calculated, so it's fast. EponaX does this for cars[^2611.35081] |
| **One model with switches** | Given any of picture, action and future, fill in what's missing. [Cosmos 3](model:cosmos-3) works this way[^2606.02800] |

### How one comes into being
```steps
Watch: Pretrain on millions of hours of video, without any actions.
Guess actions: Derive hidden "what has changed" signs between two pictures.
Connect: Add a few hundred hours of robot data with real joint values.
Adapt: Fine-tune for this robot and this task.
Speed up: Distil into a few steps so that it's fast enough.
```

### First results
- **[DreamZero](model:dreamzero)** (Nvidia, February 2026) did more than twice as well as VLAs on new tasks and in new places, by its authors' own account, on real robots. It manages seven decisions a second[^2602.15922].
- **A comparison** of both kinds under disturbances such as other light or other wording came out less clearly. World-action models were robust. A good VLA trained on varied data was sometimes just as robust, and the others needed at least 4.8 times as long per calculation[^2603.22078].
- **[FLUX 3 Action](model:flux-3-action)** (September 2026) has open weights. Its makers report 38% of tasks solved in a simulated test, against 28% for the best open VLA. So both still fail most of the time.

### What it might be good for
- **Little robot data:** knowledge about movement comes from videos.
- **New objects:** whoever has seen how cloths fall is less surprised by them.
- **Checking before acting:** look at the imagined future and reject it if something breaks.
- **Judging without a robot:** try out a new control in the model.
- **[Driving](topic:autonomous-driving):** own path and behaviour of others in one prediction.

### What speaks against it
Video models are heavy. A robot needs a decision every 20 to 50 milliseconds. Much computing goes into background details that don't matter for the grasp. And a video may be plausible although the arm could never move like that.

### How to judge reports
Compared with a VLA of the *same* size and the same data? On real robots, with how many trials? Does prediction still help when there's *plenty* of robot data? So far only a few papers answer all of these, and many comparisons take place only in simulation.
# maths
**One distribution for both.** With observation $o$, instruction $\ell$, future pictures $v$ and actions $a$:

$$
p(v,a\,|\,o,\ell)
$$

From this you get everything else by calculation:

$$
\underbrace{p(a|o,\ell)=\int p(v,a|o,\ell)\,dv}_{\text{control (VLA)}},\quad\underbrace{p(v|a,o,\ell)}_{\text{world model}},\quad\underbrace{p(a|v,o,\ell)}_{\text{inverse dynamics}}
$$

**Two ways to factor it:**

$$
p(v,a|o,\ell)=p(v|o,\ell)\,p(a|v,o)\quad\text{or}\quad p(a|o,\ell)\,p(v|a,o)
$$

The first imagines success and looks for the movement. The second part, reading movement from two pictures, is a simple task and needs little data. That's the reason for the hope of getting by with few robot hours.

**The loss** is a sum:

$$
L=\lambda_vL_{\text{picture}}+\lambda_aL_{\text{action}}
$$

A second of video has perhaps 4,000 tokens, the action 50 steps of 7 values. Without weighting, the picture would make up 92% of the signal.

**The time budget.** At 20 Hz there are 50 ms per decision. A video model with 30 steps of 40 ms each needs 1.2 s. Ways out: predict a block of 1.5 s and keep calculating in the background, distil to 2 steps (80 ms), or leave out the picture when in use.
# wrong
> It's just a VLA with a new name.

The difference is that predicting the future is part of the training, so that videos *without* actions can teach too. How much that brings in practice is being investigated: the first comparisons look promising, but not clear-cut.
