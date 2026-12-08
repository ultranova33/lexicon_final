---
{
 "title": "Walking downhill in the fog",
 "topic": "Gradient descent and Adam",
 "slug": "gradient-descent-and-adam",
 "track": "ml",
 "order": 14,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A model has millions of numbers to set. Nobody can try them all. So how?",
 "byte": "The learning rate is often the first setting worth checking when training misbehaves.",
 "teaser": "Next stop: reinforcement learning and Q-learning.",
 "explain": "how gradient descent updates a model",
 "sources": [
  {
   "title": "Google ML Crash Course: Gradient descent",
   "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent"
  },
  {
   "title": "PyTorch docs: Adam",
   "url": "https://docs.pytorch.org/docs/stable/generated/torch.optim.Adam.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Loss",
   "def": "A number saying how wrong the model currently is."
  }
 ],
 "quiz": [
  {
   "q": "The gradient points",
   "options": [
    "In the direction of steepest increase",
    "To the minimum exactly",
    "Nowhere"
   ],
   "answer": 0,
   "why": "So we step the opposite way."
  },
  {
   "q": "Stochastic gradient descent updates using",
   "options": [
    "Only the whole dataset",
    "No data",
    "A small batch or single example"
   ],
   "answer": 2,
   "why": "Noisier but much cheaper steps."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The learning rate is far too large. What is likely?",
    "options": [
     "Nothing changes",
     "Smooth slow progress",
     "The loss jumps around or grows"
    ],
    "answer": 2,
    "why": "Each step overshoots the valley."
   }
  }
 ],
 "checked": false
}
---

Training means finding weights that make the **loss** small. **Gradient descent** is how.

## Think of a hill in fog

You cannot see the valley, but you can feel the slope under your feet. Take a step downhill, feel again, repeat.

## The update

```
w = w - learning_rate * gradient
```

The **gradient** says how the loss changes as each weight changes. The minus sign moves downhill.

## How much data per step

- **Batch:** all examples. Stable but slow.
- **Stochastic:** one example. Fast and noisy.
- **Mini batch:** a few dozen or hundred. ==The usual choice.==

One pass over all data is an **epoch**.

## The learning rate

{{predict}}

Too small and training crawls. Many setups lower it over time with a **schedule**.

## Momentum and Adam

**Momentum** keeps some of the previous direction, like a ball rolling, which smooths zigzags. **Adam** combines momentum with a separate step size for each weight, based on recent gradient sizes. It often works well with little tuning. **AdamW** applies weight decay more cleanly and is common for transformers.

## Try it

Minimise `(w - 3) ** 2` by hand:

```
w, lr = 0.0, 0.1
for step in range(30):
    grad = 2 * (w - 3)
    w -= lr * grad
    print(step, round(w, 4))
```

Try `lr` of 0.01, then 1.1. Watch it crawl, then explode.

## Why scaling features helps

If one input ranges over thousands and another between 0 and 1, the loss surface becomes a long narrow valley. Steps bounce from side to side and creep along the bottom. Putting features on similar scales rounds the valley out, so the same learning rate suits every direction.

## Debugging training

==Plot the loss.== Flat from the start may mean the rate is tiny or gradients are not flowing. Wild swings or NaN suggest it is too high. Before training on everything, check the model can overfit a handful of examples. If it cannot, there is a bug, and no optimiser will rescue it. Neural networks have many valleys, and a good one is enough.
