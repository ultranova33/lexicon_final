---
{
 "title": "Teaching machines to see",
 "topic": "CNNs",
 "slug": "cnns",
 "track": "genai",
 "order": 3,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A cat in the top corner and a cat in the middle. Must the network learn both?",
 "byte": "The same small filter slides over the whole image, reusing its weights everywhere.",
 "teaser": "Next stop: RNNs, LSTMs and diffusion.",
 "explain": "how convolution and pooling work",
 "sources": [
  {
   "title": "Stanford CS231n: Convolutional networks",
   "url": "https://cs231n.github.io/convolutional-networks/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Filter",
   "def": "A small grid of weights that responds to a pattern."
  }
 ],
 "quiz": [
  {
   "q": "A key advantage of convolution is",
   "options": [
    "It only works on text",
    "No training needed",
    "Weight sharing across positions"
   ],
   "answer": 2,
   "why": "Far fewer parameters than connecting everything."
  },
  {
   "q": "Max pooling",
   "options": [
    "Increases image size",
    "Adds colour",
    "Keeps the largest value in each small region"
   ],
   "answer": 2,
   "why": "It shrinks the map and keeps strong signals."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A 32 by 32 image is passed through a 3 by 3 filter with no padding and stride 1. Output size?",
    "options": [
     "3 by 3",
     "30 by 30",
     "32 by 32"
    ],
    "answer": 1,
    "why": "(32 - 3) / 1 + 1 = 30."
   }
  }
 ],
 "checked": false
}
---

A colour photo of modest size has hundreds of thousands of numbers. Connecting each to every neuron is wasteful and ignores that nearby pixels belong together. **Convolutional neural networks** use that structure.

## Think of a magnifying glass

You scan a page with a small window looking for one shape. Wherever it appears, you recognise it with the same skill.

## Convolution

A small **filter**, often 3 by 3, slides across the image. At each position it multiplies and adds, producing a **feature map** that says where the pattern appears. A layer learns many filters.

Output size is `(input - filter + 2 * padding) / stride + 1`.

{{predict}}

==The same weights are used at every position==, so a pattern learned in one place is detected in others.

## Pooling

**Max pooling** takes the biggest value in each small block, reducing size and giving some tolerance to small shifts.

## Stacking

Early layers often respond to edges and colours, later layers to textures and parts, then whole objects. A final part turns these into class scores. **ResNet** added skip connections, which made very deep networks trainable.

## Try it

```
import torch, torch.nn as nn
conv = nn.Conv2d(3, 16, kernel_size=3)
x = torch.randn(1, 3, 32, 32)
print(conv(x).shape)  # 1, 16, 30, 30
```

Count its parameters: 16 filters times (3×3×3 weights plus 1 bias) gives 448.

## A mistake to avoid

Augmenting in ways that change the answer. Flipping a photo of a dog is fine. Flipping a handwritten digit or a road sign can turn it into something else.

## In your project

==Do not train from scratch with a few hundred photos.== Take a model pretrained on a large dataset and retrain the last layers: **transfer learning**. Augment with flips and crops that make sense for your subject. And check what the model really learned: one that "detects" illness from a hospital's label in the corner of a scan has learned the wrong thing very well. Vision transformers are now a strong alternative too.
