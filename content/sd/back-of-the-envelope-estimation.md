---
{
 "title": "Rough numbers, real decisions",
 "topic": "Back of the envelope estimation",
 "slug": "back-of-the-envelope-estimation",
 "track": "sd",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "One database or twenty? You have two minutes and no calculator.",
 "byte": "A day has 86,400 seconds. Call it 100,000 and the maths becomes easy.",
 "teaser": "Next stop: scaling up against scaling out.",
 "explain": "how to estimate traffic and storage from a user count",
 "sources": [
  {
   "title": "Wikipedia: Back-of-the-envelope calculation",
   "url": "https://en.wikipedia.org/wiki/Back-of-the-envelope_calculation"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Peak factor",
   "def": "How much higher the busiest moment is than the average."
  }
 ],
 "quiz": [
  {
   "q": "Why multiply the average by a peak factor?",
   "options": [
    "To use bigger numbers",
    "Computers are slow at night",
    "Traffic is not spread evenly"
   ],
   "answer": 2,
   "why": "You must survive the busiest moment."
  },
  {
   "q": "The goal of estimation is",
   "options": [
    "Memorising prices",
    "An exact figure",
    "The right order of magnitude"
   ],
   "answer": 2,
   "why": "It guides the design, nothing more."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "10 million requests a day is roughly how many per second on average?",
    "options": [
     "About 100",
     "About 10,000",
     "About 1 million"
    ],
    "answer": 0,
    "why": "Ten million divided by about a hundred thousand seconds."
   }
  }
 ],
 "checked": false
}
---

Estimation tells you whether a design is for one machine or a hundred. You do not need precision. ==You need to avoid being wrong by a factor of a thousand.==

## Think of cooking for a wedding

Nobody counts grains of rice. You take the guest count, guess a portion, and add a margin. Systems differ in one way: demand can jump far faster than a guest list.

## Handy numbers

- One day is about 100,000 seconds.
- A thousand KB is about a MB, a thousand MB about a GB, a thousand GB about a TB.
- Memory is much faster than disk, and a trip across the world is far slower than one inside a data centre.

## A worked example

A notes app has 1 million daily users. Each writes 2 notes and reads 20.

- Writes: 2 million a day, about 20 per second.
- Reads: 20 million a day, about 200 per second.
- With a peak factor of 5: about 100 writes and 1,000 reads per second.

Storage: if a note is 2 KB, 2 million notes add 4 GB a day, roughly 1.5 TB a year before copies and indexes.

{{predict}}

## What it tells you

Those write rates are modest for one well tuned database. Storage grows steadily, so plan for it. Reads outnumber writes ten to one, so a cache is worth considering.

## Try it

Estimate the daily storage for your class WhatsApp group: messages, photos and videos separately. Notice which one dominates, then compare with the app's storage screen.

## In an interview

Say your assumptions out loud, round hard, and ==end each calculation with a decision==. A page of arithmetic that changes nothing wastes time. If the interviewer gives different numbers, redo it cheerfully, because the method is what they are checking.
