---
{
 "title": "Big models on small machines",
 "topic": "LoRA and quantisation",
 "slug": "lora-and-quantisation",
 "track": "genai",
 "order": 10,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "The model needs far more memory than your laptop GPU has. Give up?",
 "byte": "Storing weights in 4 bits instead of 16 cuts their memory to about a quarter.",
 "teaser": "Next stop: prompt engineering.",
 "explain": "how LoRA trains cheaply and quantisation shrinks models",
 "sources": [
  {
   "title": "Hugging Face PEFT: LoRA",
   "url": "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora"
  },
  {
   "title": "Hugging Face: Quantization overview",
   "url": "https://huggingface.co/docs/transformers/quantization/overview"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Parameter",
   "def": "One learned number inside a model."
  }
 ],
 "quiz": [
  {
   "q": "LoRA trains",
   "options": [
    "Only the tokeniser",
    "Small added matrices while the original weights stay frozen",
    "Every weight from zero"
   ],
   "answer": 1,
   "why": "Far fewer numbers to update."
  },
  {
   "q": "Quantisation",
   "options": [
    "Deletes the training data",
    "Adds more layers",
    "Stores numbers with fewer bits"
   ],
   "answer": 2,
   "why": "Less memory, some possible loss of quality."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A model has 7 billion parameters stored as 16 bit numbers. Roughly how much memory for the weights?",
    "options": [
     "112 GB",
     "14 GB",
     "7 GB"
    ],
    "answer": 1,
    "why": "7 billion times 2 bytes."
   }
  }
 ],
 "checked": false
}
---

Large models are heavy to run and heavier to train. Two ideas make them far more reachable.

## Think of a thick textbook

Rewriting the whole book for your course is expensive. Sticking a few notes in the margins is cheap. Printing it in a smaller font makes it lighter to carry, at some cost in clarity.

## LoRA

**Low Rank Adaptation** freezes the original weights. For chosen layers it learns two small matrices whose product is added to the original. ==You train and store only the small part==, which is often a tiny fraction of the model's size. You can keep different adapters for different tasks.

This is one kind of **PEFT**, parameter efficient fine tuning.

## Quantisation

Weights are usually trained in 16 or 32 bit formats. **Quantisation** stores them in 8 or 4 bits, with scaling factors to map back.

{{predict}}

At 4 bits that becomes roughly 3.5 GB, plus extra for the KV cache and activations during use. ==Quality usually drops a little==, and more at very low bit widths, so measure on your task.

**QLoRA** combines both: keep the frozen base in 4 bits and train LoRA adapters on top.

## Try it

Run a small quantised model locally with Ollama or llama.cpp. Compare the same prompts on two quantisation levels, noting speed, memory and answer quality.

## Practical advice

Estimate memory first: parameters times bytes per parameter, then leave headroom. Check the **licence** of any open model before using it in a product. And evaluate with a fixed set of your own examples. ==A smaller model that is good at your task== often beats a giant one that is slow and costly. Fine tuning will not fix missing facts, and bad training examples are faithfully learned.
