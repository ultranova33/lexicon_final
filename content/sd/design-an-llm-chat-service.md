---
{
 "title": "Design an LLM chat service",
 "topic": "Design an LLM chat service",
 "slug": "design-an-llm-chat-service",
 "track": "sd",
 "order": 30,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Every reply costs money and takes seconds. Now serve a million students.",
 "byte": "The model has no memory of your chat. The app sends the history again each time.",
 "teaser": "Last stop on this track. Try machine learning next.",
 "explain": "how to serve a chat model with streaming, limits and safety",
 "sources": [
  {
   "title": "MDN: Server-sent events",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Token",
   "def": "A small piece of text that a model reads or writes."
  }
 ],
 "quiz": [
  {
   "q": "Streaming a reply mainly improves",
   "options": [
    "Database size",
    "The model's knowledge",
    "The wait until text first appears"
   ],
   "answer": 2,
   "why": "The user reads while the rest is generated."
  },
  {
   "q": "Per user token limits protect against",
   "options": [
    "Slow typing",
    "Runaway cost and unfair use",
    "Spelling mistakes"
   ],
   "answer": 1,
   "why": "One client cannot consume the whole budget."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A conversation grows very long. What happens to cost per reply if you resend everything?",
    "options": [
     "It drops to zero",
     "It grows",
     "It stays the same"
    ],
    "answer": 1,
    "why": "More input tokens are processed each turn."
   }
  }
 ],
 "checked": false
}
---

This question is common now. It is a normal system design problem with ==a very slow, very expensive dependency in the middle==.

## Requirements

Send a message, see the reply appear, keep history. Control cost, handle bursts, and refuse harmful use.

## The pieces

1. A gateway handles login and rate limits, counted in requests and in tokens.
2. A chat service stores messages and builds the prompt.
3. An inference layer calls a model provider or your own GPU servers.
4. The reply is **streamed** back, often with server sent events.

## Building the prompt

A model has a limited **context window**. Keep the system instructions and recent turns, summarise older ones, and fetch relevant documents with retrieval when needed, known as RAG.

{{predict}}

## Slow and scarce

Generation takes seconds, so requests stay open much longer than usual. Put a queue or admission limit in front of the model, so overload produces a polite wait instead of timeouts everywhere. Servers that run models group several requests into a batch to use GPUs well.

## Saving money

Send easy tasks to a smaller model. Cache identical or shared parts of prompts where supported. Cap reply length. Let users stop generation, and actually stop it on the server.

## Try it

Use any model API's streaming option from a short script, or run a small open model locally with Ollama, and time the first token against the full reply.

## What strong answers add

Treat user text and retrieved documents as untrusted: **prompt injection** is when they try to override your instructions, so ==never give the model more permissions than the user has==. Check input and output for unsafe content. Record tokens, delay and errors per request, and test changes to prompts or models against a fixed set of examples before releasing them.
