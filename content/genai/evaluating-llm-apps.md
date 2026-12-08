---
{
 "title": "Proving it works",
 "topic": "Evaluating LLM apps",
 "slug": "evaluating-llm-apps",
 "track": "genai",
 "order": 23,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "You changed one line of the prompt. Did the app get better or only different?",
 "byte": "A handful of lucky tries is not a test.",
 "teaser": "Next stop: AI coding assistants.",
 "explain": "how to evaluate an LLM application repeatably",
 "sources": [
  {
   "title": "Hamel Husain: your AI product needs evals",
   "url": "https://hamel.dev/blog/posts/evals/"
  }
 ],
 "glossary": [
  {
   "term": "Eval",
   "def": "A repeatable test of a model's or app's behaviour."
  },
  {
   "term": "Regression",
   "def": "Something that used to work and now does not."
  }
 ],
 "quiz": [
  {
   "q": "What is a good source of test cases?",
   "options": [
    "Real failures and real user questions",
    "Only questions you know it answers",
    "Random characters only"
   ],
   "answer": 0,
   "why": "Tests should reflect what happens in use."
  },
  {
   "q": "If a model grades answers, you should",
   "options": [
    "Trust it completely",
    "Check its grades against human judgement",
    "Never look at the answers"
   ],
   "answer": 1,
   "why": "The judge can be wrong or biased too."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A new prompt fixes the case you were looking at. What should you check next?",
    "options": [
     "Nothing, ship it",
     "That the font looks right",
     "That other known cases still pass"
    ],
    "answer": 2,
    "why": "Fixes often break something else."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Ordinary code either returns the right value or not. Model output varies, so you need **evals**: a fixed set of cases and a clear way to score them.

{{predict}}

## Build the set

Start with twenty real inputs. Add every bug you find. Include awkward ones: empty input, another language, a question outside your scope, an attempt to trick it.

## Choose the checks

From cheapest to costliest:

1. **Code checks**: valid JSON, contains the order number, under 100 words, no banned phrase.
2. **Reference checks**: matches a known correct label.
3. **Model judge**: another model scores against a written rubric.
4. **Human review**: a person reads a sample.

==Use plain code wherever the property can be stated precisely==.

## Writing a rubric

"Is it good?" gives mush. "Does the answer cite a retrieved passage, and say it does not know when none applies?" gives something you can score.

## Run it every time

When you change the prompt, model or retrieval, run the whole set and compare. Record the pass rate and read the cases that flipped. Because outputs vary, run important cases several times.

## Watch production

Collect feedback, sample real conversations with care for privacy and turn failures into new cases. Offline tests cannot guess everything users will do.

## Separate the parts

For a system that searches and then answers, test retrieval and answering on their own. Otherwise a failure does not tell you which half to fix.

## Be honest about the number

A 95 per cent pass rate means one in twenty fails on cases you thought of. Decide whether that is acceptable for the task. ==The score is only as good as the examples behind it==, so keep adding the ones that surprised you.
