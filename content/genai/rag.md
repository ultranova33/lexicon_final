---
{
 "title": "Let the model look it up",
 "topic": "RAG",
 "slug": "rag",
 "track": "genai",
 "order": 12,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Ask a chatbot about your college's attendance rule and it invents one. How do you fix that?",
 "byte": "Most \"chat with your documents\" apps search first and generate second.",
 "teaser": "Next stop: AI agents and MCP.",
 "explain": "how retrieval augmented generation grounds answers",
 "sources": [
  {
   "title": "Lewis et al: Retrieval-Augmented Generation",
   "url": "https://arxiv.org/abs/2005.11401"
  },
  {
   "title": "pgvector",
   "url": "https://github.com/pgvector/pgvector"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Chunk",
   "def": "A small piece of a document stored for retrieval."
  }
 ],
 "quiz": [
  {
   "q": "RAG stands for",
   "options": [
    "Retrieval-Augmented Generation",
    "Random Answer Generator",
    "Rapid API Gateway"
   ],
   "answer": 0,
   "why": "Retrieve, then generate."
  },
  {
   "q": "A re-ranker",
   "options": [
    "Reorders retrieved chunks by relevance",
    "Deletes documents",
    "Trains the base model"
   ],
   "answer": 0,
   "why": "It improves what goes into the prompt."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The right paragraph is never retrieved. Can the model answer correctly from your documents?",
    "options": [
     "Only with more temperature",
     "Yes, always",
     "Not reliably"
    ],
    "answer": 2,
    "why": "The answer depends on what was fetched."
   }
  }
 ],
 "checked": false
}
---

A model knows what it saw in training, not your notes, and it may guess confidently. **RAG** hands it the right pages at question time.

## Think of an open book exam

You do not memorise everything. You find the right page and answer from it. Find the wrong page and your answer is wrong, however well you write.

## Preparing

1. Collect documents.
2. Split them into **chunks**.
3. Turn each chunk into an **embedding**.
4. Store vectors with the text and its source.

## Answering

1. Embed the question.
2. Retrieve the closest chunks.
3. Optionally **re-rank** them.
4. Put them in the prompt with the question.
5. Generate an answer that cites them.

```
Answer using only the sources below.
If they do not contain the answer, say you do not know.
[1] ...  [2] ...
Question: ...
```

{{predict}}

## Where it goes wrong

Chunks that cut a rule in half, outdated documents, and questions needing an exact code that vector search misses. ==Hybrid search==, keywords plus vectors, helps. So do sensible chunk sizes with some overlap.

## Try it

Index ten pages of your own notes with a sentence embedding model and print the top three chunks for five questions, ==before adding any language model==. If retrieval is poor, fix that first.

## RAG or fine tuning

Use RAG when the facts change or are private, such as timetables and policies. Updating them means updating documents, not training a model. Fine tuning suits a fixed style or output format. They can be combined.

## Build it responsibly

Evaluate retrieval and answers separately. Show sources so users can check. Enforce permissions at retrieval time, so one user never receives another's documents in the prompt. And treat retrieved text as ==data, not instructions==: a document can contain words designed to hijack the model. RAG reduces invented answers, but does not remove them.
