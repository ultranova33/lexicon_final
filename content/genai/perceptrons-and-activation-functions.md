---
{
 "title": "The smallest piece of a neural network",
 "topic": "Perceptrons and activation functions",
 "slug": "perceptrons-and-activation-functions",
 "track": "genai",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Stack a hundred straight lines and you still get a straight line. What fixes that?",
 "byte": "A single perceptron cannot learn XOR, a rule any child can follow.",
 "teaser": "Next stop: backpropagation.",
 "explain": "why networks need non linear activation functions",
 "sources": [
  {
   "title": "PyTorch docs: Non-linear activations",
   "url": "https://docs.pytorch.org/docs/stable/nn.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Neuron",
   "def": "A unit that weighs its inputs, adds a bias and applies a function."
  }
 ],
 "quiz": [
  {
   "q": "ReLU outputs",
   "options": [
    "Always between -1 and 1",
    "max(0, x)",
    "The sum of all inputs"
   ],
   "answer": 1,
   "why": "Negative inputs become zero."
  },
  {
   "q": "Softmax is typically used to",
   "options": [
    "Turn scores into probabilities that add to 1",
    "Compress files",
    "Remove neurons"
   ],
   "answer": 0,
   "why": "Common for choosing one of many classes."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A deep network uses no activation functions at all. What can it represent?",
    "options": [
     "Only a linear function",
     "Nothing",
     "Any shape"
    ],
    "answer": 0,
    "why": "Linear layers combined stay linear."
   }
  }
 ],
 "checked": false
}
---

Neural networks look mysterious until you open one unit.

## Think of a voting committee

Each input is a member's opinion, some count more than others, and the committee approves if the weighted total clears a bar. A network is committees reporting to committees.

## The perceptron

```
z = w1*x1 + w2*x2 + b
output = 1 if z > 0 else 0
```

It draws one straight boundary. It can learn AND and OR. It cannot learn **XOR**, because no single line separates those cases.

## Layers and activations

Stacking units into layers, a **multilayer perceptron**, solves this, but only if each unit applies a **non linear activation**. ==Without it, any number of layers collapses into one linear function.==

{{predict}}

## The common ones

- **Sigmoid:** squeezes into 0 to 1. Used for yes or no outputs.
- **Tanh:** squeezes into -1 to 1.
- **ReLU:** `max(0, x)`. Cheap, and the usual default in hidden layers.
- **GELU:** a smooth relative, common in transformers.
- **Softmax:** turns a list of scores into probabilities.

Sigmoid and tanh flatten at the extremes, so their gradients become tiny, which slows deep networks. ReLU avoids this for positive values, though a unit stuck on negatives can stop learning, the "dying ReLU".

## Try it

Open the TensorFlow Playground in your browser. Choose the circle dataset, remove all hidden layers and press play: it fails. Add one hidden layer with a few neurons and watch the boundary bend. Then switch the activation to linear and see it fail again.

## Remember

==A network is weighted sums with bends between them.== The weights are what training finds. More layers and units give more capacity, which also means more data needed and more chance to overfit. For tabular student projects, a small network is plenty, and often a tree model does better still. Always compare.
