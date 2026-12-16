# plain
Driving is easy for 99% of the time. Keep your lane, keep your distance, stop at red. A computer has been able to do that for a long time.

The remaining 1% is the problem. A ball rolls into the road, and you know that a child will follow. A policeman waves you through on red. A mattress lies on the motorway. No one has practised that, and you still do the right thing, because you understand the *world* and not only the traffic rules.

That's why self-driving has taken longer than announced in 2016. Yet it isn't a dream any more. In several cities in the USA and China taxis run without anyone at the wheel.

One thing to remember: on many cars it says something like "autopilot". In most of them *you* are still the driver, and responsible, every second.
# how
### The levels
| Level | Who drives? | Who is watching? |
|---|---|---|
| **0 to 1** | The person, with help | The person |
| **2** | The car steers and brakes | **The person, all the time** |
| **3** | The car, under certain conditions | The person must take over when asked |
| **4** | The car, within a fixed area | Nobody. Robotaxis |
| **5** | The car, everywhere | Nobody. Doesn't exist |

Between 2 and 4 there isn't a small step but a different world. At level 2 a fault is annoying, because you're paying attention. At level 4 nobody's there.

### How a car thinks
```steps
Perceive: What's there? Lanes, cars, people, traffic lights, from cameras, radar and laser.
Locate: Where exactly am I, with or without a precise map?
Predict: Where will the others be in 5 seconds? Several possibilities.
Plan: A path that's safe, legal and comfortable.
Control: Steering, accelerator and brake, many times a second.
```

### Two schools
| | **Single parts** | **All in one** (end-to-end) |
|---|---|---|
| Structure | A separate program per step | A network from camera to path |
| Advantage | Errors can be found | Information isn't lost on the way |
| Disadvantage | Rigid, joints between the parts | Hard to explain |

In the middle: *one* network with intermediate results that can be looked at. UniAD showed this way[^2212.10156], and a survey arranges the field[^2306.16927]. A safety layer with firm rules usually lies on top.

### Seeing with what?
| Sensor | Good | Bad |
|---|---|---|
| **Camera** | Colour, signs, cheap | Darkness, glare, distances |
| **Laser (lidar)** | Exact distances | Expensive, heavy rain |
| **Radar** | Speed, fog | Coarse |

Some rely on all three, others almost entirely on cameras. A dispute that only accident statistics will settle.

### New techniques
[World models](topic:world-models) generate rare dangers for practice. Language models explain an unusual scene ("the road is closed for a marathon"). In EMMA a single [vision-language model](topic:vision-language-models) turns the camera pictures straight into a path[^2410.23262]. Nvidia's open [Alpamayo](model:alpamayo-r1-10b) models write down a reason along with the path[^2511.00088]. That makes them easier to check, but a good-sounding reason needn't be the real one. Maps are drawn while driving. And the fleet reports difficult moments automatically.

### Trying it out
[CARLA](tool:carla) is a free simulator with a whole city. [openpilot](tool:openpilot) is an open driver assistance system for many cars, level 2.

### Rules
Since June 2026 there are [worldwide rules](https://news.un.org/en/story/2026/06/1167797) for cars that drive entirely by themselves. A UN body adopted them. Such a system must drive at least as safely as a competent human, the maker must show how it ensures that, and the car must record what happens. Each country still decides for itself what it allows on its roads.

### How is safety proved?
Simulation, replaying real journeys with variations, test tracks, then real roads with supervision, then without. And a comparison with human drivers on the *same* roads. Operators' figures aren't always comparable: city or motorway? Which accidents count? How often did someone take over remotely?

The largest public comparison comes from [Waymo itself](https://waymo.com/safety/impact/). By June 2026 its cars had driven 271 million miles (437 million km) without a driver. It reports 82% fewer crashes with injuries than human drivers would have had in the same places. The raw reports are public, so others can recalculate it. Snow hardly occurs in these figures.

An average can hide single weaknesses, though. In Texas, Waymo cars [drove past stopped school buses](https://www.ntsb.gov/investigations/Pages/HWY26FH007.aspx) while children were getting on, which is forbidden there. The US accident investigators opened a case.
# maths
**How far do you have to drive?** If a fatal accident happens once per 160 million km, then for 95% certainty that the car is *no worse*, it has to drive without one for

$$
\frac{3}{1/160\text{ million}}=480\text{ million km}
$$

(the rule of three: zero events in $n$ trials still allows a rate of up to $3/n$). A fleet of 1,000 cars with 100,000 km a year would need almost 5 years. And after every major software update it would strictly speaking start again. This is why people also count lighter accidents and near misses, which happen far more often.

**Stopping distance** at speed $v$, reaction time $t_r$ and deceleration $a$:

$$
s=v\,t_r+\frac{v^2}{2a}
$$

At 50 km/h ($13.9$ m/s) and $a=8$ m/s²: the braking distance is $12.1$ m. A person with $1.5$ s needs $32.9$ m in total, a system with $0.5$ s only $19.0$ m. That's 14 metres, three car lengths.

**Planning as weighing up.** For every possible path $\tau$:

$$
J(\tau)=w_1\,P(\text{collision})+w_2\,\text{rule violation}+w_3\,\text{jerk}+w_4\,\text{delay}
$$

with $w_1$ far above the rest. With several possible futures $k$ of probability $p_k$, you take $\sum_kp_kJ_k(\tau)$, or look at the worst case. A 2% chance that a child runs out is enough to slow down.

**Seeing twice.** If the camera overlooks a person with $10^{-3}$ and the laser with $10^{-3}$, *independently*, both miss with $10^{-6}$. In fog both see badly at the same time, and the calculation no longer holds.
# wrong
> It says "self-driving", so the car is responsible.

Look at the level. At level 2 *you* are the driver and liable, whatever the advertising calls it. Tesla's "Full Self-Driving (Supervised)" is such a system. For Europe it had to be [renamed "Assisted Driving"](https://electrek.co/2026/12/15/tesla-assisted-driving-fsd-eu-approval-vote/) before the EU countries voted for it on 15 December 2026.
