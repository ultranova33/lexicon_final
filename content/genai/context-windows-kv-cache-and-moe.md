---
{
 "title": "How much a model can hold",
 "topic": "Context windows, KV cache and MoE",
 "slug": "context-windows-kv-cache-and-moe",
 "track": "genai",
 "order": 8,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "Late in a long chat, the assistant forgets your first message. Why?",
 "byte": "The model itself keeps no memory between requests. The conversation is sent again.",
 "teaser": "Next stop: pretraining, fine tuning and RLHF.",
 "explain": "what limits context and how caching and experts save work",
 "sources": [
  {
   "title": "Hugging Face: Caching",
   "url": "https://huggingface.co/docs/transformers/cache_explanation"
  },
  {
   "title": "Hugging Face: Mixture of Experts explained",
   "url": "https://huggingface.co/blog/moe"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Context window",
   "def": "The most tokens a model can consider at once."
  }
 ],
 "quiz": [
  {
   "q": "The context window is measured in",
   "options": [
    "Minutes",
    "Files",
    "Tokens"
   ],
   "answer": 2,
   "why": "Input and output share it."
  },
  {
   "q": "In a Mixture of Experts model, each token",
   "options": [
    "Uses every parameter",
    "Uses only some of the experts",
    "Skips the model"
   ],
   "answer": 1,
   "why": "That saves computation."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Without a KV cache, what happens when generating each new token?",
    "options": [
     "Earlier tokens' keys and values are recomputed",
     "The model retrains",
     "Nothing is computed"
    ],
    "answer": 0,
    "why": "The cache avoids that repeated work."
   }
  }
 ],
 "checked": false
}
---

Three terms you meet whenever people discuss large language models.

## Context window

The **context window** is how many tokens the model can look at in one go: instructions, history, documents and its own reply. Beyond it, something must be dropped or summarised. Chat apps do this for you, and ==what they drop is what the model "forgets"==.

A bigger window is not free: more text costs more and takes longer, and important details can be overlooked in a very long prompt.

## Think of a desk

Only the papers on the desk can be read. The filing cabinet might hold everything, but someone has to fetch the right page onto the desk.

## KV cache

A model writes one token at a time. Each step needs the keys and values of all earlier tokens.

{{predict}}

The **KV cache** stores them. ==It trades memory for speed.== The cache grows with the length of the text and the number of simultaneous users, and is often what limits how many requests a GPU can serve.

## Mixture of Experts

In an **MoE** model, some layers contain many parallel "expert" networks, and a small **router** sends each token to a few. The model can have a huge number of parameters while using only a fraction per token. The whole thing still has to be stored in memory, and balancing the experts is tricky.

## Try it

Paste a long document into a chat tool and ask about a detail from the middle. Then ask in a fresh chat with only the relevant section. Compare the answers. Use a tokeniser to count how many tokens your document is.

## Designing around it

==Send what is relevant, not everything.== Keep instructions short and clear, summarise old turns, and retrieve passages when needed. Put fixed text at the start of the prompt, since some providers can reuse cached prefixes and charge less. Limits change quickly between models, so check the current documentation rather than a number you remember.
