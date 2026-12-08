---
{
 "title": "Ask before you draw",
 "topic": "Functional vs non functional requirements",
 "slug": "functional-vs-non-functional-requirements",
 "track": "sd",
 "order": 16,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "You designed a perfect chat app. The interviewer wanted it to work offline.",
 "byte": "Most weak design answers fail in the first two minutes, before a single box is drawn.",
 "teaser": "Next stop: latency, throughput and the nines.",
 "explain": "how to turn a vague prompt into requirements you can design for",
 "sources": [
  {
   "title": "Wikipedia: Non-functional requirement",
   "url": "https://en.wikipedia.org/wiki/Non-functional_requirement"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Scope",
   "def": "What you will build, and what you are leaving out."
  }
 ],
 "quiz": [
  {
   "q": "\"Users can reset their password\" is",
   "options": [
    "Non-functional",
    "A database choice",
    "Functional"
   ],
   "answer": 2,
   "why": "It describes a feature."
  },
  {
   "q": "Why list what is out of scope?",
   "options": [
    "To skip testing",
    "To focus the design and avoid surprises",
    "To look busy"
   ],
   "answer": 1,
   "why": "Both sides then agree on what is being judged."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "\"Search results should appear within 200 milliseconds.\" What kind of requirement is that?",
    "options": [
     "Neither",
     "Functional",
     "Non-functional"
    ],
    "answer": 2,
    "why": "It says how well the system must work, not what it does."
   }
  }
 ],
 "checked": false
}
---

"Design Instagram." That is the whole question, and it is deliberately too big. Your first job is to shrink it.

## Think of ordering a building

An architect asks how many rooms you need, and also whether the area floods. The first is about what the building does. The second is about the conditions it must survive. Unlike a building, software can often be changed later, though the cost grows quickly.

## Two lists

**Functional requirements** are the ==things users can do==: upload a photo, follow someone, see a feed.

**Non-functional requirements** are qualities: how fast, how many users, how much downtime is acceptable, how fresh the data must be, how secure.

{{predict}}

## A simple routine

1. List three or four core features and confirm them.
2. Say what you are skipping, such as stories or ads.
3. Ask about scale: daily users, reads compared with writes.
4. Ask what matters most when things conflict. Is a slightly old like count fine? Is losing a message ever fine?

Write the answers where you can point back to them.

## Why it changes the design

A read heavy system points towards caches and copies of data. A system where money moves points towards transactions and careful retries. Two apps with the same features can need very different insides, because the qualities differ.

## Try it

Pick an app on your phone. Write five functional and five non-functional requirements for it, and put a number on each quality, such as "a message arrives within two seconds on a normal network". Vague words like "fast" cannot be tested.

## In a real project

Teams argue most about requirements nobody wrote down. In an interview, spend a few minutes here, then keep using the answers: "we said reads dominate, so I will cache this". ==That link between a requirement and a choice== is what separates a design from a pile of familiar boxes.
