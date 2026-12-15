# plain
A bank refuses someone a loan. "The computer said so" is not an answer, and in many places it isn't a legal one.

**Explainable AI** tries to say which facts pushed a decision, and how hard. Your income helped. The two late payments hurt more.

For some models this is easy: you can read them like a recipe. For a network with millions of weights nobody can. So people use indirect methods. Change one input a little and see whether the answer moves. Hide a part of the picture. Fit a simple model that imitates the complicated one near this single case.

Such explanations are useful, above all for finding mistakes. They are also easy to believe too much. They tell you about the model, and not necessarily about the world.
# how
### Choose a model you can read, if you can
Linear models, short decision trees, rule lists and **generalised additive models** show their reasoning directly. On tables they often come close to the best black box. When decisions are serious, try them first.

### Otherwise, explain from outside
| Method | How it works | Scope |
|---|---|---|
| **Permutation importance** | Shuffle one column, see how much worse it gets | Whole model |
| **Partial dependence, ICE** | Change one input, plot the prediction | Whole model, or one case |
| **LIME** | Fit a simple model around one case[^1602.04938] | One case |
| **SHAP** | Share the prediction fairly among the inputs[^1705.07874] | One case, can be summed up |
| **Counterfactuals** | The smallest change that flips the answer | One case |
| **Anchors** | A rule that is enough for this answer | One case |

Counterfactuals are often what people want: "with 3,000 more in income, it would have been approved."

### For neural networks
- **Saliency** uses gradients to find sensitive pixels. Quick and noisy.
- **Integrated gradients** adds them up along a path from a neutral input[^1703.01365].
- **Grad-CAM** shows which region of the picture mattered[^1610.02391].
- **Occlusion** covers parts and watches the score.
- **Probing, sparse autoencoders, circuits** look inside the network itself. See [interpretability](topic:interpretability).

### Traps
- Correlated inputs share credit in arbitrary ways.
- Two methods can disagree about the same case.
- Some saliency maps hardly change when the network's weights are randomised. Test yours that way.
- A model can give a pleasant explanation and decide for another reason. This holds for a language model describing [its own reasoning](topic:chain-of-thought) too.

### What good practice looks like
Decide who the explanation is for: the customer, the engineer or the auditor. Check that it is *faithful*, meaning that it predicts what the model does when the input changes. [SHAP](tool:shap) and [Captum](tool:captum) have tested implementations.
# maths
**Shapley values.** Three friends share a taxi. Who pays what? Let them get in one after another, note what each adds to the fare, and average over every order. For feature $i$ among all features $F$:

$$
\phi_i=\sum_{S\subseteq F\setminus\{i\}}\frac{|S|!\,(|F|-|S|-1)!}{|F|!}\,\big[f(S\cup\{i\})-f(S)\big]
$$

They add up exactly to the prediction minus the average prediction.

**Example.** With nothing known the model says 10. Income alone gives 30, age alone 20, both together 50. Then

$$
\phi_{\text{income}}=\tfrac12(30-10)+\tfrac12(50-20)=25,\qquad \phi_{\text{age}}=\tfrac12(20-10)+\tfrac12(50-30)=15
$$

and $25+15=40=50-10$.

**The cost.** There are $2^{|F|}$ subsets: about a million for 20 features. So SHAP samples them, or uses the structure of the model. For trees there is an exact and fast way.

**Integrated gradients.** From a neutral input $x'$ to the real one:

$$
\text{IG}_i=(x_i-x_i')\int_0^1\frac{\partial f\big(x'+\alpha(x-x')\big)}{\partial x_i}\,d\alpha
$$

These too sum to $f(x)-f(x')$. The choice of neutral input matters: a black image can't give any credit to black pixels.
# wrong
> The highlighted words are the reason for the decision.

They are an estimate of influence, made by a second method with its own assumptions. And they concern the model. If it learned that hospitals are full of ill people, "hospital" will be highlighted, but hospitals don't cause illness.
