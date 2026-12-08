---
{
 "title": "How the next word is picked",
 "topic": "Decoding and sampling",
 "slug": "decoding-and-sampling",
 "track": "genai",
 "order": 17,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Ask the same question twice and get two answers. Is the model changing its mind?",
 "byte": "The model gives probabilities. A separate rule chooses from them.",
 "teaser": "Next stop: reasoning models.",
 "explain": "what temperature, top-k and top-p change",
 "sources": [
  {
   "title": "Hugging Face: generation strategies",
   "url": "https://huggingface.co/docs/transformers/generation_strategies"
  }
 ],
 "glossary": [
  {
   "term": "Temperature",
   "def": "A setting that sharpens or flattens the probabilities."
  },
  {
   "term": "Greedy decoding",
   "def": "Always taking the most likely token."
  }
 ],
 "quiz": [
  {
   "q": "What does top-p sampling keep?",
   "options": [
    "The smallest set of likely tokens whose probabilities reach p",
    "Only the last p words",
    "p random files"
   ],
   "answer": 0,
   "why": "The set grows or shrinks with the model's certainty."
  },
  {
   "q": "Does a temperature of zero make answers correct?",
   "options": [
    "Yes, always",
    "No, only more consistent",
    "It stops the model"
   ],
   "answer": 1,
   "why": "A consistent answer can be consistently wrong."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You want the same, predictable extraction every time. Which temperature suits?",
    "options": [
     "Very high",
     "It has no effect",
     "Low, near zero"
    ],
    "answer": 2,
    "why": "Low temperature strongly favours the top choice."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

At each step the model produces a probability for every possible next token. Choosing one is called **decoding** or sampling.

{{predict}}

## Greedy

Take the most likely token every time. Steady, but writing can turn repetitive and dull.

## Temperature

**Temperature** reshapes the odds before choosing. Low values make the favourite dominate. High values give long shots a better chance. Imagine "The sky is" with blue at 70 per cent: at low temperature you almost always get blue; at high temperature "grey" or "falling" show up more.

## Cutting the tail

- **Top-k**: consider only the k most likely tokens.
- **Top-p**, or nucleus sampling: keep the smallest group whose total probability reaches p, such as 0.9.

Both stop very unlikely tokens from slipping in and derailing a sentence.

==The model supplies the odds, your settings decide how daring to be with them==.

## Choosing settings

- Extracting data, classifying, writing code: low temperature.
- Brainstorming names or story ideas: higher.

Change one setting at a time. Some providers fix or limit these for certain models, so check the documentation.

## Why answers still differ

Even at temperature zero, small numerical differences on the hardware can change a result now and then. Do not write tests that demand the exact same text; check that the output has the properties you need.

## Try it yourself

Ask a model for five names for a coffee shop at a low temperature, then at a high one, several times each. The low setting tends to repeat the safe choices, while the high one wanders and occasionally produces nonsense.

## Stopping

Generation ends when the model produces an end marker, hits your **maximum length** or meets a stop sequence you set. A reply cut off in mid sentence usually means the limit was too small, and your code should check the reason it stopped before using the result.

==Sampling controls variety, not truth==. For accuracy, give better information and verify.
