---
{
 "title": "Asking well",
 "topic": "Prompt engineering",
 "slug": "prompt-engineering",
 "track": "genai",
 "order": 11,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Same model, same question, much better answer. What did you change?",
 "byte": "A model cannot read your mind. Everything it knows about your task is in the prompt.",
 "teaser": "Next stop: RAG.",
 "explain": "how clear instructions, examples and settings shape output",
 "sources": [
  {
   "title": "Anthropic: Prompt engineering overview",
   "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"
  },
  {
   "title": "OpenAI: Prompt engineering guide",
   "url": "https://developers.openai.com/api/docs/guides/prompt-engineering"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Temperature",
   "def": "A setting that controls how varied the output is."
  }
 ],
 "quiz": [
  {
   "q": "Few shot prompting means",
   "options": [
    "Asking very quickly",
    "Retraining the model",
    "Including a few examples in the prompt"
   ],
   "answer": 2,
   "why": "Examples show the pattern you want."
  },
  {
   "q": "Asking for step by step reasoning can help with",
   "options": [
    "Turning on the screen",
    "Multi step problems",
    "Saving disk space"
   ],
   "answer": 1,
   "why": "The model works through intermediate steps."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You need the same input to give very consistent output. What temperature?",
    "options": [
     "Low",
     "It does not matter",
     "High"
    ],
    "answer": 0,
    "why": "Low temperature favours the most likely tokens."
   }
  }
 ],
 "checked": false
}
---

A **prompt** is the input you give a language model. Writing it well is mostly writing clearly.

## Think of briefing a new intern

"Make a report" gets you something. "A one page summary for the principal, three risks first, in simple English" gets you what you wanted.

## What to include

- The task and the goal behind it.
- Relevant context and data.
- The audience and tone.
- The output format.
- Limits: what to avoid, and what to do if unsure.

## Techniques

**Zero shot:** just ask. **Few shot:** add examples of input and output. **Chain of thought:** ask it to reason before answering, useful for harder problems. Many newer models can do extended reasoning themselves. **Prompt chaining:** split a big job into smaller calls.

Separate instructions from material:

```
Summarise the text between the tags in 3 bullets.
If it has no deadline, write "none".
<text> ... </text>
```

## Sampling settings

**Temperature** controls randomness. **Top p** limits choices to the most probable tokens whose combined probability reaches p.

{{predict}}

Low temperature is still not a promise of identical or correct output.

## Try it

Take one vague prompt and improve it in three steps, adding context, then format, then an example. Keep the outputs side by side.

## A before and after

Before: "explain deadlock". After: "Explain deadlock to a second year student who knows threads but not locks. Use one everyday example, then a short code sample, under 200 words." ==The second prompt states the reader, the shape and the limit==, so the model has far less to guess.

## Work like an engineer

==Test prompts on many inputs, not one.== Keep a small set of tricky cases and rerun them whenever you change the wording or the model. Ask for structured output such as JSON when code will read it, and still validate it. And never paste passwords, keys or other people's private data into a tool you do not control. A clever phrase matters far less than clear context and honest checking.
