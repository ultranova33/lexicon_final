---
{
 "title": "Do not pay to read it twice",
 "topic": "Prompt caching",
 "slug": "prompt-caching",
 "track": "genai",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Every request resends the same long manual. Surely the model can remember it?",
 "byte": "A cache reuses work only when the beginning of the prompt is identical.",
 "teaser": "Next stop: evaluating LLM apps.",
 "explain": "how prompt caching cuts cost and delay",
 "sources": [
  {
   "title": "Claude docs: prompt caching",
   "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
  },
  {
   "title": "Sharvin Shah: a guide to RAG",
   "url": "https://www.sharvinshah.com/guides/rag"
  }
 ],
 "glossary": [
  {
   "term": "Prefix",
   "def": "The unchanged beginning of a prompt."
  },
  {
   "term": "Cache hit",
   "def": "A request that reuses stored work."
  }
 ],
 "quiz": [
  {
   "q": "Where should the content that changes each request go?",
   "options": [
    "At the very beginning",
    "In the file name",
    "At the end"
   ],
   "answer": 2,
   "why": "Stable material first keeps the shared prefix long."
  },
  {
   "q": "Does a cached prompt make the model remember past conversations?",
   "options": [
    "No, it only reuses processing of identical text",
    "Yes, for ever",
    "It trains the model"
   ],
   "answer": 0,
   "why": "You still send the content each time."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You put the current time at the very top of the system prompt. What happens to caching?",
    "options": [
     "It improves",
     "It breaks, because the prefix changes every time",
     "It makes no difference"
    ],
    "answer": 1,
    "why": "Anything after the first change cannot be reused."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Many applications send the same large block with every request: instructions, tool definitions, a product manual. The model has to process it again and again.

{{predict}}

## The idea

With **prompt caching**, the provider keeps the processed form of the start of your prompt for a while. The next request that begins in exactly the same way reuses it.

Typically that means lower cost for the cached part and a faster first reply. Writing to the cache may cost extra, entries expire after a limited time and there is a minimum length. Check your provider's current prices and rules.

## Exact prefix

==Reuse stops at the first character that differs==. So order your prompt from most stable to most changeable:

```
tools
system instructions
long reference documents
conversation so far
the new question
```

## Things that silently break it

- A timestamp or request ID near the top.
- Tool definitions listed in a different order.
- JSON keys serialised differently each time.
- Editing earlier messages instead of appending.
- Switching models.

## Verify, do not assume

Responses usually report how many tokens were read from the cache. Log it. If the number stays at zero, compare two consecutive prompts character by character and find the difference.

## When it pays

A long prompt reused many times in a short period: chat with a big document, agents taking many steps, a busy assistant with a fixed manual. For rare, one-off calls it may save nothing.

## A rough picture

Suppose your instructions and manual are thirty pages and each question is two lines. Without caching, every question pays to process all thirty pages again. With it, the pages are processed once per cache lifetime and the two lines are the new work.

## What it is not

It is not a cache of answers. The model still generates a fresh reply. Caching whole answers for identical questions is a separate technique with its own risks, such as serving stale or someone else's information.

==Keep the beginning boring and unchanging== and the savings tend to follow.
