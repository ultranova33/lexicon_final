---
{
 "title": "Memory, gates and noise",
 "topic": "RNNs, LSTMs and diffusion",
 "slug": "rnns-lstms-and-diffusion",
 "track": "genai",
 "order": 4,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "To predict the next word, a model must remember the earlier ones. How long can it?",
 "byte": "Diffusion models learn to make pictures by practising how to remove noise.",
 "teaser": "Next stop: tokenisation and BPE.",
 "explain": "how recurrent networks remember and how diffusion generates",
 "sources": [
  {
   "title": "PyTorch docs: LSTM",
   "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html"
  },
  {
   "title": "Hugging Face: Diffusion models course",
   "url": "https://huggingface.co/learn/diffusion-course/unit0/1"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Hidden state",
   "def": "The summary a recurrent network carries from step to step."
  }
 ],
 "quiz": [
  {
   "q": "An LSTM adds",
   "options": [
    "Image filters only",
    "A second keyboard",
    "Gates that control what to keep and forget"
   ],
   "answer": 2,
   "why": "This helps longer memory."
  },
  {
   "q": "A diffusion model generates by",
   "options": [
    "Removing noise step by step",
    "Copying one training image",
    "Searching a photo album"
   ],
   "answer": 0,
   "why": "It starts from random noise."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A plain RNN reads a very long paragraph. What does it struggle with?",
    "options": [
     "Using numbers",
     "Reading any word",
     "Remembering things from the start"
    ],
    "answer": 2,
    "why": "Gradients fade over long distances."
   }
  }
 ],
 "checked": false
}
---

Two families, two problems: data that arrives in order, and creating new images.

## Recurrent networks

An **RNN** reads one item at a time and updates a **hidden state**, like keeping a running note while listening. The same weights are used at each step. Over long sequences, early information fades and gradients vanish.

{{predict}}

## LSTM and GRU

An **LSTM** keeps a separate memory cell with **gates** that decide what to forget, what to add and what to output. A **GRU** is a lighter version with fewer gates. ==Gates let useful information survive many steps.==

Both still process in order, which is hard to speed up. **Transformers** look at all positions together using attention and have largely replaced them for language.

## Diffusion

Training: take an image, add noise, and teach a network to predict that noise. Generation: ==start from pure noise and remove a little at a time==, guided by a text prompt if given. It is like a sculptor clearing away dust until a shape appears, except the shape was never there before.

## Older generators

**Autoencoders** compress and rebuild data. **VAEs** make that compressed space smooth enough to sample from. **GANs** pit a generator against a judge: sharp results, but tricky to train.

## Try it

```
import torch, torch.nn as nn
lstm = nn.LSTM(input_size=8, hidden_size=16, batch_first=True)
out, (h, c) = lstm(torch.randn(1, 20, 8))
print(out.shape, h.shape)
```

For diffusion, try a hosted demo of an open model and vary the number of steps with the same seed.

## Remember

Recurrent networks carry a summary forward. Diffusion models refine noise backward into data. Different jobs, different tools.

## When to use what

For a small time series on a modest device, an LSTM or even simple regression can be sensible. ==Newer is not automatically better== for your data. For generated images, remember to consider consent, copyright and clear labelling, because convincing fakes can harm real people.
