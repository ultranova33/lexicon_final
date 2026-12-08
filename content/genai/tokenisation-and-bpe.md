---
{
 "title": "AI does not read words",
 "topic": "Tokenisation and BPE",
 "slug": "tokenisation-and-bpe",
 "track": "genai",
 "order": 5,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Why can a chatbot struggle to count the letters in a word?",
 "byte": "The chatbot you use does not see your words. It sees chunks with numbers on them.",
 "teaser": "Next stop: embeddings, where those numbers start to carry meaning.",
 "explain": "how byte pair encoding splits text into tokens",
 "sources": [
  {
   "title": "Hugging Face LLM Course: Byte-Pair Encoding",
   "url": "https://huggingface.co/learn/llm-course/chapter6/5"
  }
 ],
 "glossary": [
  {
   "term": "Token",
   "def": "A chunk of text the model treats as one unit."
  },
  {
   "term": "Vocabulary",
   "def": "The fixed list of tokens a model knows."
  }
 ],
 "quiz": [
  {
   "q": "In what order are merge rules applied to new text?",
   "options": [
    "Random",
    "The order they were learned",
    "Alphabetical"
   ],
   "answer": 1,
   "why": "Later merges build on earlier ones."
  },
  {
   "q": "Why does byte level BPE avoid unknown characters?",
   "options": [
    "Any text can be written with 256 byte values",
    "It asks the user",
    "It skips them"
   ],
   "answer": 0,
   "why": "Every character is made of bytes that are already in the vocabulary."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "\"u\" followed by \"g\" is the most common pair in your training text. What does BPE do?",
    "options": [
     "Merges it into one new token",
     "Deletes it",
     "Counts it as a sentence"
    ],
    "answer": 0,
    "why": "Frequent neighbours get glued together."
   }
  }
 ],
 "checked": false
}
---

Models work with numbers. Before your sentence reaches one, a **tokeniser** cuts it into pieces and swaps each piece for an ID. ==The pieces are often parts of words.==

## Building blocks

Making a separate brick for every possible word is hopeless. A box of common pieces can build any word, including ones nobody has seen. Unlike toy bricks, these pieces are chosen by counting.

## How Byte-Pair Encoding learns

1. Start with a vocabulary of single characters from the training text.
2. Count which two neighbouring tokens appear together most.
3. Merge them into a new token and add it to the vocabulary.
4. Repeat until the vocabulary is the size you want.

In the Hugging Face course example, `u` and `g` merge into `ug` first. Later `h` and `ug` become `hug`.

{{predict}}

## Reading new text

The tokeniser cleans the text, splits it into words, breaks those into characters, then ==replays the merge rules in the order it learned them==.

A character it has never seen becomes an **unknown token**. **Byte level BPE**, used by GPT-2 and RoBERTa, starts from the 256 byte values instead, so nothing is unknown.

BPE started life as a way to compress text. GPT, BART and DeBERTa also use it.

## Why this explains odd behaviour

If a word arrives as one or two chunks, the model does not directly see its individual letters. That is one reason spelling and letter counting puzzles can trip it up.

## Try it with real tools

With the Hugging Face `transformers` library installed:

```
from transformers import AutoTokenizer
tok = AutoTokenizer.from_pretrained("gpt2")
print(tok.tokenize("unbelievably tasty biryani"))
```

Then tokenise a sentence in Tamil or Hindi and compare how many pieces you get with the English version.

## At scale

Models have a limit on, and APIs are usually billed by, tokens rather than words. Text that splits into many small pieces costs more and fills the context window faster.

This is why a fixed list of subword pieces can still handle words it has never met.
