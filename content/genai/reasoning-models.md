---
{
 "title": "Models that think before answering",
 "topic": "Reasoning models",
 "slug": "reasoning-models",
 "track": "genai",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Some models pause, work through steps, then reply. Is the pause worth paying for?",
 "byte": "More thinking can help with hard problems and wastes money on easy ones.",
 "teaser": "Next stop: vector databases.",
 "explain": "when a reasoning model is worth its extra time and cost",
 "sources": [
  {
   "title": "OpenAI docs: reasoning models",
   "url": "https://developers.openai.com/api/docs/guides/reasoning"
  }
 ],
 "glossary": [
  {
   "term": "Reasoning tokens",
   "def": "Tokens a model spends working before its final answer."
  },
  {
   "term": "Effort setting",
   "def": "A control for how much the model should think."
  }
 ],
 "quiz": [
  {
   "q": "Where do extra reasoning steps tend to help most?",
   "options": [
    "Copying a sentence",
    "Multi step problems such as debugging or maths",
    "Saying hello"
   ],
   "answer": 1,
   "why": "There is something to work out."
  },
  {
   "q": "Is a model's shown reasoning guaranteed to be how it reached the answer?",
   "options": [
    "Yes, always",
    "Only on Tuesdays",
    "No"
   ],
   "answer": 2,
   "why": "Treat explanations as helpful but not proof."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You need to turn a date like 3/4/26 into a fixed format, millions of times. Which fits best?",
    "options": [
     "A small fast model or plain code",
     "The highest effort reasoning model",
     "A longer pause"
    ],
    "answer": 0,
    "why": "Simple, repetitive tasks gain little from deliberation."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **reasoning model** is trained to work through a problem before committing to an answer. It generates intermediate steps, checks and sometimes changes direction, then gives the reply.

{{predict}}

## Why it helps

A language model produces one token at a time. Writing out steps gives it room to do the problem in stages instead of jumping to a conclusion. Training further rewards approaches that lead to correct results.

## What it costs

Those intermediate **reasoning tokens** take time and are usually billed, even when you do not see them in full. Many services offer an **effort** setting to trade depth for speed.

## When to use one

- Debugging across several files.
- Planning a multi step task.
- Maths, logic and careful comparisons.

## When not to

- Formatting, translation of short text, simple lookup.
- Anything where a rule in ordinary code would do.
- Chat where users expect an instant reply.

==Match the effort to the difficulty==.

## Prompting differs a little

State the goal, the constraints and what a good answer looks like. Long scripts telling it exactly how to think are often less useful than a clear description of success. Follow your provider's current advice, since it changes between model generations.

## Do not over trust the thinking

A summary of reasoning can look convincing and still be wrong, and it may not reflect everything that influenced the answer. Verify results that matter: run the code, check the sum, read the source.

==More thinking lowers some mistakes and removes none of your duty to check==.

## Measure on your work

Take twenty real examples, run them at two effort levels and compare quality, time and cost. The right choice is usually obvious once you have the table in front of you.
