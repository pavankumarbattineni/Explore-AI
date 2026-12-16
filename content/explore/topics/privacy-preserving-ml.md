# plain
Everyone in a firm would like to know the average salary. Nobody wants to reveal their own. Can that be done?

Yes. Everyone adds a random amount to their salary before naming it. Each single figure is worthless, but over many people the random amounts cancel out and the average is nearly right.

**Privacy-preserving learning** works with ideas like this. It's needed, because models remember more than they should. Researchers have got a language model to recite names, telephone numbers and addresses from its training text word for word.

There are several tools against that. Delete the data beforehand. Leave it where it is and send the model to it. Add noise. Each costs something, usually accuracy, and none is enough alone.
# how
### The attacks
| Attack | What is revealed |
|---|---|
| **Extraction** | Word-for-word training text. Shown with GPT-2[^2012.07805] |
| **Membership** | Was this person in the training data? |
| **Reconstruction** | Images or text calculated back from gradients |
| **Use** | What employees type into a chatbot |

### The defences
| Technique | Idea | Price |
|---|---|---|
| **Data minimisation** | Don't collect what you don't need | None |
| **Masking** | Detect and replace names and numbers | Some are always missed |
| **Deduplication** | What appears once is rarely memorised | Small |
| **[Synthetic data](topic:synthetic-data)** | Artificial in place of real records | Less exact, not safe automatically |
| **Federated learning** | The data stay on the device, only updates travel[^1602.05629] | Slower, updates can leak too |
| **Secure aggregation** | The server sees only the sum | Extra communication |
| **Differential privacy** | Limit each person's influence and add noise[^1607.00133]. Google trained a whole language model this way, [VaultGemma](model:vaultgemma-1b)[^2510.15001] | Accuracy |
| **Homomorphic encryption** | Compute on encrypted data | Very slow |
| **Confidential computing** | Protected areas in the processor. Apple follows a similar idea with its [Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/): nothing is kept after the answer, and outsiders can inspect the software | Trust in the hardware |
| **Unlearning** | Remove a person's data afterwards[^1912.03817] | Hard to prove |

### A round of federated learning
```steps
Send: The server sends the current model to a thousand phones.
Learn: Each learns a little on its own data.
Return: Only the changes come back, limited, with noise and encrypted.
Average: The server forms the mean and sends out the next version.
```

Keyboards have learned new words in this way, and hospitals work together without exchanging patient files.

### If you only *use* AI
Mask personal data before sending, check the storage period and whether your inputs are used for training, use business contracts, or [run the model yourself](topic:running-models-locally).

### Tools
[Presidio](tool:presidio) finds and masks personal data. [Flower](tool:flower) organises federated learning. [Opacus](tool:opacus) brings differential privacy to PyTorch.
# maths
**Differential privacy.** A method $M$ is $(\varepsilon,\delta)$-private if for any two data sets $D,D'$ that differ in one person, and any set of results $S$:

$$
P[M(D)\in S]\le e^{\varepsilon}\,P[M(D')\in S]+\delta
$$

Whether or not you take part hardly changes the result. A small $\varepsilon$ means strong protection.

**The simplest case: tossing a coin.** "Have you ever evaded tax?" Toss secretly. Heads: tell the truth. Tails: toss again and say "yes" for heads, "no" for tails.

$$
P(\text{"yes"}|\text{yes})=0.75,\quad P(\text{"yes"}|\text{no})=0.25\;\Rightarrow\;\varepsilon=\ln3=1.10
$$

Nobody can be convicted by a "yes". And yet, if 40% say "yes", the true share can be calculated:

$$
\hat p=\frac{0.40-0.25}{0.5}=30\%
$$

**When training (DP-SGD).** Limit each person's gradient $g_i$ to length $C$, then add noise:

$$
\tilde g=\frac1B\Big(\sum_{i}g_i\cdot\min\Big(1,\frac{C}{\lVert g_i\rVert}\Big)+\mathcal N(0,\sigma^2C^2I)\Big)
$$

Limiting makes sure nobody counts too much. The noise hides what remains. Small groups lose most, because their rare signals disappear first.

**Federated averaging** with $n_k$ examples on device $k$:

$$
w=\sum_k\frac{n_k}{n}\,w_k
$$
# wrong
> We deleted the names, so it's anonymous.

Postcode, date of birth and sex together identify most people. Ordinary facts in combination give someone away. Anonymity has to be calculated, not assumed.
