# plain
Nearly all AI runs on the same kind of chip. Two quite different ideas are being researched alongside.

The first copies the brain. Your nerve cells are silent most of the time and only fire when something happens. A **neuromorphic** chip does the same: no signal, no work, hardly any electricity. The whole brain gets by on about 20 watts, roughly as much as a dim light bulb.

The second uses quantum physics. A **quantum computer** works with states that contain many possibilities at once. For certain puzzles it would be unbeatable.

Both are fascinating, and both attract big promises. So it's worth being sober: for training or running language models, neither has shown a practical advantage so far. You don't need them today. But it's good to know what they are.
# how
### Neuromorphic
| | Ordinary network | Spiking network |
|---|---|---|
| Signal | A number | A pulse at a point in time |
| Work | Every unit, every step | Only when pulses arrive |
| Memory | Separate from the arithmetic | Right next to it |
| Learning | Backpropagation | Substitute slopes, or local rules |
| Good for | Nearly everything | Sensors, hearing, movement, constant watching |

Known research chips include Intel's Loihi, IBM's TrueNorth, and SpiNNaker in Manchester and Dresden. IBM's newer NorthPole keeps memory next to the arithmetic but works without pulses. In a small study a language model of 370 million parameters ran on Loihi 2, with about half the energy of a small graphics chip. The authors call the results preliminary[^2503.18002]. An overview of the field appeared in *Nature*[^10.1038/s41586-019-1677-2]. An **event camera** fits well: each pixel reports only when something changes.

### Quantum
| Approach | Idea | State |
|---|---|---|
| **Parameterised circuits** | A circuit with adjustable angles is trained like a network | Small demonstrations |
| **Quantum kernels** | Measure similarity in an enormous space | An advantage only for constructed data |
| **Linear algebra (HHL)** | Solve systems of equations faster | Proven, with strict conditions |
| **Chemistry and materials** | Simulate quantum systems with quantum systems | The most promising field |

An overview describes the early ideas[^1611.09347]. Progress with **error correction** is real. In 2024 Google showed that a protected unit of information gets *more* reliable as more qubits are added[^2408.13687]. Large error-free machines don't exist yet. IBM [plans](https://www.ibm.com/quantum/blog/large-scale-ftqc) one with 200 such protected units for 2029.

### Three hurdles for quantum AI
1. **Loading data.** Ordinary data must first be brought into quantum states. That can eat up the entire advantage.
2. **Reading out.** A measurement returns a few bits, not all possibilities.
3. **Flat landscapes.** With growing size, the gradients of many circuits become vanishingly small ("barren plateaus").

### How to judge announcements
Compared with the *best* ordinary method? On a useful task or an invented one? Including loading and reading? With how many error-corrected qubits? And who has repeated it?

### The opposite direction works already
Ordinary AI helps to design quantum computers, to correct their errors and to control them. See [AI for science](topic:ai-for-science).
# maths
**A spiking unit** (leaky integrate and fire). The voltage $V$ leaks and collects input $I$:

$$
V_t=\lambda V_{t-1}+I_t,\qquad V_t\ge\theta\Rightarrow\text{pulse, then }V_t=0
$$

With $\lambda=0.9$, $\theta=1$ and constant $I=0.3$: $V=0.30,\;0.57,\;0.81,\;1.03$. It fires in step 4 and starts again. Stronger input means more frequent pulses. Without input nothing happens.

The step function "fires or doesn't" has the derivative zero nearly everywhere. For learning, a smooth **substitute slope** is used on the way back, such as $\frac{1}{(1+|V-\theta|)^2}$.

**A qubit** is a vector of length 1 with two complex entries:

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad|\alpha|^2+|\beta|^2=1
$$

$n$ qubits need $2^n$ entries. For $n=50$ with 16 bytes each, that's $1.8\times10^{16}$ bytes, 18 petabytes. This is why ordinary computers can't simulate them at some point.

**But you can't read them all.** A measurement returns $x$ with probability $|\alpha_x|^2$, and then the state is gone. The art is to let wrong answers cancel each other out beforehand.

**How large is the gain?** Searching among $N$ unsorted entries takes about $\frac{\pi}{4}\sqrt N$ steps with Grover's method, against $N/2$. For $N=10^6$ that's 785 against 500,000. That is impressive, but not exponential, and it's lost again if every step is a thousand times slower.
# wrong
> Quantum computers will soon train the next big language model.

Nothing published so far supports that. Language models live on enormous amounts of ordinary data, and bringing those in is precisely what quantum computers are bad at.
