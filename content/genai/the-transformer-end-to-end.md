---
{
 "title": "The whole machine, end to end",
 "topic": "The transformer end to end",
 "slug": "the-transformer-end-to-end",
 "track": "genai",
 "order": 16,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You have met attention. What else sits between your words and the reply?",
 "byte": "A transformer is the same kind of block stacked many times.",
 "teaser": "Next stop: decoding, how one next word gets chosen.",
 "explain": "how a transformer turns tokens into a prediction",
 "sources": [
  {
   "title": "The Illustrated Transformer",
   "url": "https://jalammar.github.io/illustrated-transformer/"
  }
 ],
 "glossary": [
  {
   "term": "Embedding",
   "def": "A vector that represents a token."
  },
  {
   "term": "Residual connection",
   "def": "Adding a layer's input to its output."
  }
 ],
 "quiz": [
  {
   "q": "What does a language model output at each step?",
   "options": [
    "A finished essay at once",
    "A database table",
    "A score for every possible next token"
   ],
   "answer": 2,
   "why": "One token is then picked and fed back in."
  },
  {
   "q": "What does a causal mask prevent?",
   "options": [
    "A position from looking at later tokens",
    "The model from reading at all",
    "Users from typing"
   ],
   "answer": 0,
   "why": "Otherwise the model could copy the answer it must predict."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The words of a sentence are given to attention with no position information. What is lost?",
    "options": [
     "Their spelling",
     "Their order",
     "Their language"
    ],
    "answer": 1,
    "why": "Attention alone treats the input as a set."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A large language model is mostly one design repeated: the **transformer**.

{{predict}}

## The path of a sentence

1. **Tokenise**: text becomes pieces with ID numbers.
2. **Embed**: each ID becomes a vector.
3. **Add position**: without it, "dog bites man" and "man bites dog" look alike.
4. **Pass through many blocks**.
5. **Score** every token in the vocabulary as the possible next one.

## Inside a block

Two parts do the work:

- **Self attention** lets each position gather information from others.
- A **feed forward network** then processes each position on its own.

Around both are **residual connections**, which add the input back to the output, and **normalisation**, which keeps numbers well behaved. These make it possible to train very deep stacks.

==Attention moves information between words, the feed forward part digests it==.

## Encoder and decoder

The original design had an **encoder** that reads the input and a **decoder** that writes the output, useful for translation. Many chat models are **decoder only**: they read and write one continuing sequence. A **causal mask** stops each position from seeing the future.

## Training in one line

Show the model huge amounts of text and, at every position, ask it to predict the next token. Adjust the weights to make the right one more likely. Facts, grammar and style are all picked up in service of that task.

## Generating

At use time the model predicts one token, appends it and runs again. ==A long reply is many small predictions in a row==. That is why output arrives word by word, and why longer answers take longer.

## What follows from the design

The model has no separate fact table it looks things up in. Knowledge is spread through its weights, which is one reason it can state something false with complete fluency.
