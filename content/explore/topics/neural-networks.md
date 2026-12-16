# plain
A single artificial neuron does something trivial. It takes a few numbers, gives each a weight, adds them up, and decides how strongly to pass the result on.

One of them can hardly do anything. Put a thousand side by side, feed their results to another layer, and then another, and something remarkable happens. Early layers notice simple things, such as edges. Later ones combine edges into shapes, and shapes into faces. Nobody designs those steps. They appear while the network learns.

Learning means adjusting the weights. The network guesses, the error is measured, and every weight is nudged a little so that the next guess is better. Repeat that millions of times.

A modern language model is the same thing at enormous size: up to trillions of weights, all of them found by nudging.
# how
```lab
neuron-playground
```

Each layer computes a weighted sum and then bends the result with a non-linear **activation**. The bend is essential. Without it, any stack of layers would collapse into a single straight-line rule.

### Activations
| Function | Shape | Used in |
|---|---|---|
| **Sigmoid, tanh** | Flatten at both ends, so learning stalls | Gates, old networks |
| **ReLU** | Zero below 0, straight above | Vision, general default |
| **Leaky ReLU** | A slight slope below 0 | When ReLU units die |
| **GELU, SiLU** | A smooth ReLU | Transformers |
| **SwiGLU** | One half decides how much of the other passes | Most recent [language models](topic:feed-forward) |
| **Softmax** | Turns scores into probabilities | The last layer |

### Kinds of network
- **Feed-forward**, also called a multilayer perceptron: straight through, every unit connected to the next layer.
- **[Convolutional](topic:cnn)**: small shared filters, for images.
- **[Recurrent](topic:rnn)**: carries a memory along a sequence.
- **[Graph](topic:graph-neural-networks)**: passes messages along connections.
- **[Transformer](topic:transformer)**: every position looks at every other.
- **Kolmogorov-Arnold**: learns the shape of the bend on every connection[^2404.19756]. A comparison at equal size found ordinary networks better at nearly everything except fitting formulas[^2407.16674].

### Why depth helps
Features are built from features. A deep network reuses "edge" in a thousand shapes. A shallow one has to describe every shape from the beginning.

### Getting it to train
- **Starting weights** matter. Xavier initialisation suits tanh and He initialisation suits ReLU: both keep signals the same size from layer to layer.
- **[Normalisation](topic:regularization)** and **[residual connections](topic:residual-connections)** keep deep stacks stable.
- **[Backpropagation](topic:backpropagation)** finds the direction, and an **[optimiser](topic:optimizers)** takes the step.

The first trainable neuron, the [perceptron](model:perceptron), dates from 1958[^10.1037/h0042519]. Alone it can't learn XOR, "one or the other but not both". One hidden layer solves it.
# maths
**One layer.** With input $x$, weights $W$, bias $b$ and activation $\phi$:

$$
h=\phi(Wx+b)
$$

A layer from 784 inputs to 128 units has $784\cdot128+128=100{,}480$ parameters.

**Why the bend is needed.** Without $\phi$, two layers are

$$
W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2)
$$

which is one layer again.

**XOR with two hidden units.** With ReLU, take $h_1=\text{ReLU}(x_1+x_2)$ and $h_2=\text{ReLU}(x_1+x_2-1)$, then $y=h_1-2h_2$.

| $x_1$ | $x_2$ | $h_1$ | $h_2$ | $y$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 | 1 | 0 |

No single line can separate these four points, but the hidden layer moves them to where a line can.

**Universal approximation.** One hidden layer with enough units can come as close as you like to any continuous function on a bounded region[^10.1007/BF02551274]. The theorem doesn't say how many units, and it doesn't promise that training will find them.
# wrong
> Neural networks work like the brain.

They were inspired by neurons in the 1940s and have gone their own way since. Real neurons send spikes over time and learn in ways we only partly understand. And a whole brain runs on about 20 watts.
