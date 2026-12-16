# plain
"Put the apple in the bowl." A child of three can do it. For a robot it's a masterpiece.

It has to find the apple, even if it's half hidden behind the milk. It has to know what a bowl is. And it has to move seven joints so that the fingers close gently, twenty times a second and without knocking over the vase.

In the past people programmed every movement. That works in a factory where everything always lies in the same place. In a kitchen it doesn't.

The new approach is to take a model that already understands pictures and language, and teach it a third language: movement. "Apple" isn't new to it then. It only needs to learn what to do with its arm. These models are called **VLA**: vision, language, action.

The big stumbling block is practice. There are billions of texts on the internet. Nobody has recorded billions of hand movements.
# how
```steps
See: Pictures from one to three cameras and the position of the joints.
Understand: The instruction in words, with knowledge from pictures and texts.
Plan: Break long tasks into pieces: "open drawer", "take out spoon".
Move: Output the next half second as a sequence of movements.
Correct: After a part of it, look again and calculate anew.
```

### How does movement come out of a network?
| Way | Idea | Example |
|---|---|---|
| **As words** | Each joint value becomes one of 256 "words" | [RT-2](model:rt-2)[^2307.15818], [OpenVLA](model:openvla)[^2406.09246] |
| **From noise** | [Flow matching](topic:flow-matching) generates a smooth path | π0[^2410.24164] and its successors |
| **In blocks** (chunks) | Many steps at once, so it doesn't jerk | Nearly all today |
| **Two speeds** | A slow model thinks, a fast one moves | Many humanoid robots |
| **With a [world model](topic:world-action-models)** | Predict the future as well | Newest direction |

[Gemini Robotics-ER 2](model:gemini-robotics-er-2) is an example of a model that does the thinking: recognising, pointing, planning.

### Where it stands
As of December 2026 the makers report these steps, and mostly nobody else has checked them:

- **Combining skills.** [π0.7](model:0.7-pi-0.7) folded laundry with a robot for which it had no laundry data. Its makers call this first signs, and with a new kitchen appliance it did much better when someone talked it through step by step.
- **Learning on the job.** Its predecessor practised on real robots and learned from corrections. On some of the hardest tasks that roughly halved the failures[^2511.14759].
- **The whole body.** [Gemini Robotics 2](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/) controls a complete humanoid, not only its arms. The model that thinks is open to developers, the ones that move only to selected partners.
- **At home.** 1X takes orders for its household robot [NEO](https://www.1x.tech/neo). For chores it doesn't know, you book a person who guides it remotely.

### Where do the data come from?
| Source | Advantage | Disadvantage |
|---|---|---|
| **Remote control** | Exactly right | Slow, expensive |
| **Shared collections** | Many robots and places | Very uneven |
| **Simulation** | Any amount, safe | Differs from reality |
| **Videos of people** | Endless | Without joint values |
| **Own practice** ([reinforcement learning](topic:reinforcement-learning)) | Gets faster and more certain than its teacher | Needs supervision |

**From simulation to reality:** vary everything at random there, such as light, colours, friction and mass, so that reality is only one more variation.

### Tools
[LeRobot](tool:lerobot) is the easiest way to start, even with an inexpensive arm. [openpi](tool:openpi) contains the π models up to π0.5. The newer ones are offered only [as a service](https://www.pi.website/blog). Simulators: [MuJoCo](tool:mujoco), [Isaac Lab](tool:isaac-lab), [Genesis](tool:genesis), [Gazebo](tool:gazebo), [Habitat](tool:habitat), [Newton](tool:newton). Around them: [ROS 2](tool:ros2) connects everything, [MoveIt](tool:moveit) and [Drake](tool:drake) plan paths, and [Rerun](tool:rerun) makes it visible.

### Reading demonstrations critically
How many attempts for this video? At what speed? Remotely controlled? A new room and new objects, or the training kitchen? In RoboArena, testers at several universities let two controls compete on real robots without knowing which is which[^2506.18123].

And does the robot keep learning once it's in use? One paper suggests six levels for that. It looked at 24 systems, and for none was there public proof of lasting improvement by itself[^2612.05701].

### Safety
A language model says something wrong, a robot *does* something wrong. So below the AI there must always be simple, tested limits: force, speed, forbidden areas, an emergency stop.
# maths
**Movement as words.** A value between $-1$ and $1$ becomes one of 256 steps:

$$
\text{token}=\Big\lfloor\frac{a+1}2\cdot255\Big\rceil
$$

$a=0.3$ becomes 166, and back, $0.302$. The error is at most $\frac1{255}=0.004$. With 7 values per step and 20 steps a second, the model has to write 140 tokens per second. This is why blocks and flow methods are used.

**Why blocks help.** A block of $k$ steps at 50 Hz lasts $\frac k{50}$ s. With $k=50$ the model has to think only once a second. But for one second it's also blind to surprises. A common compromise: calculate 50, carry out 20, calculate anew.

**The problem of copying.** A robot that only learned from perfect examples doesn't know what to do after a mistake. With an error probability $\varepsilon$ per step, the expected mistakes grow up to $\varepsilon T^2/2$. That's why people record corrections too: let the robot try, and take over when it goes wrong.

**What does "18 out of 20" mean?** A success rate of 90%, but with 95% certainty the true value lies between

$$
70\%\text{ and }97\%
$$

(Wilson interval). Another with 15 out of 20 lies between 53% and 89%. The ranges overlap, and nobody can say on this basis who's better. For a claim of 99% you'd need hundreds of trials.
# wrong
> Next year humanoid robots will do the housework.

They can do a lot in videos. The open problem is reliability in an *unknown* home, with pets, children and socks on the floor. 95% sounds good until you think of twenty glasses.
