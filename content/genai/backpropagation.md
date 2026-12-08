---
{
 "title": "Passing the blame backwards",
 "topic": "Backpropagation",
 "slug": "backpropagation",
 "track": "genai",
 "order": 2,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The network got it wrong. Which of a million weights is to blame?",
 "byte": "Backpropagation is the chain rule from calculus, applied very efficiently.",
 "teaser": "Next stop: CNNs.",
 "explain": "how gradients flow backwards through a network",
 "sources": [
  {
   "title": "PyTorch tutorial: Autograd",
   "url": "https://docs.pytorch.org/tutorials/beginner/blitz/autograd_tutorial.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Forward pass",
   "def": "Computing the output from the input."
  }
 ],
 "quiz": [
  {
   "q": "Backpropagation computes",
   "options": [
    "New training data",
    "The final accuracy only",
    "The gradient of the loss for each weight"
   ],
   "answer": 2,
   "why": "The optimiser then uses those gradients."
  },
  {
   "q": "In PyTorch, optimizer.zero_grad() is needed because gradients",
   "options": [
    "Are deleted at random",
    "Are never computed",
    "Accumulate by default"
   ],
   "answer": 2,
   "why": "Old values would be added to new ones."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Many small derivatives are multiplied across a very deep network. What can happen to early layers' gradients?",
    "options": [
     "They vanish towards zero",
     "They become text",
     "They are always 1"
    ],
    "answer": 0,
    "why": "Products of small numbers shrink fast."
   }
  }
 ],
 "checked": false
}
---

Training needs to know how each weight affected the error. Testing weights one at a time would take forever. **Backpropagation** gets all the answers in one backward sweep.

## Think of a relay of factories

The final product is faulty. The last factory works out how much its own settings contributed, and how much was due to the parts it received, and passes that complaint back down the line.

## One training step

1. **Forward pass:** compute the output and keep intermediate values.
2. **Loss:** measure the error.
3. **Backward pass:** use the **chain rule** from the loss back to each weight, reusing results layer by layer.
4. **Update:** the optimiser moves weights against their gradients.

```
for x, y in loader:
    optimizer.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()    # backpropagation
    optimizer.step()   # update
```

## A tiny example

If `y = w * x` and `loss = (y - t)**2`, then the gradient for w is `2 * (y - t) * x`. With x = 2, w = 3, t = 10: y is 6, and the gradient is -16, so ==w should increase==.

## Vanishing and exploding

{{predict}}

The opposite, gradients growing huge, is **exploding**. Remedies include ReLU style activations, careful starting weights, **normalisation** layers, **residual connections** that give gradients a shortcut, and **gradient clipping**.

## Try it

Run the tiny example in PyTorch with `requires_grad=True`, call `backward()` and print `w.grad`. It should say -16. Then verify by nudging w by 0.001 and seeing how the loss changes.

## A common bug

Forgetting `optimizer.step()` means gradients are computed and nothing changes, so the loss stays flat. Check that a weight actually differs after one step.

## Keep clear

==Backpropagation finds the gradients. Gradient descent uses them.== Interviewers like that distinction. It also explains memory use: intermediate values are stored for the backward pass, which is why training needs much more memory than running the finished model, and why you wrap prediction in `torch.no_grad()`.
