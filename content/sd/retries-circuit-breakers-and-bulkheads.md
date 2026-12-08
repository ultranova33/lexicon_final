---
{
 "title": "Surviving a slow neighbour",
 "topic": "Retries, circuit breakers and bulkheads",
 "slug": "retries-circuit-breakers-and-bulkheads",
 "track": "sd",
 "order": 24,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "One slow service, and the whole app freezes. How did it spread?",
 "byte": "A thousand clients retrying at the same instant is an attack you wrote yourself.",
 "teaser": "Next stop: strong against eventual consistency.",
 "explain": "how timeouts, backoff, breakers and bulkheads contain failure",
 "sources": [
  {
   "title": "Microsoft: Circuit Breaker pattern",
   "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Backoff",
   "def": "Waiting longer after each failed attempt."
  }
 ],
 "quiz": [
  {
   "q": "An open circuit breaker",
   "options": [
    "Calls twice as often",
    "Fails fast without calling",
    "Restarts the server"
   ],
   "answer": 1,
   "why": "It gives the broken service room to recover."
  },
  {
   "q": "Jitter is added to retries to",
   "options": [
    "Spread them out in time",
    "Make them faster",
    "Encrypt them"
   ],
   "answer": 0,
   "why": "Otherwise clients retry together."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Three layers each retry a failing call 3 times. How many calls can reach the bottom service for one user request?",
    "options": [
     "27",
     "9",
     "3"
    ],
    "answer": 0,
    "why": "Retries multiply across layers."
   }
  }
 ],
 "checked": false
}
---

In a distributed system something is always slightly broken. The goal is to ==stop one failure becoming everyone's failure==.

## Think of home electricity

A fuse cuts one circuit before the wiring burns. Separate switches mean a fault in the kitchen does not darken the bedroom.

## Timeouts first

==Never wait forever.== Without a timeout, waiting requests pile up and use every thread or connection.

## Retries with care

Retry only temporary errors, only a few times, with **exponential backoff** and random **jitter**: about 1 second, then 2, then 4, each shifted a little. Retry only operations that are safe to repeat, or make them safe with an idempotency key.

{{predict}}

## Circuit breaker

It has three states:

1. **Closed:** calls pass, failures are counted.
2. **Open:** too many failed, so calls fail at once.
3. **Half open:** after a pause, a few test calls decide whether to close or open again.

## Bulkheads

Named after the walls inside a ship. Give each dependency its own limited pool of connections or workers, so a slow recommendation service cannot use up the ones checkout needs.

## Try it

Write a client that calls an endpoint which sleeps for 10 seconds. Add a 1 second timeout, then retries with backoff, and print the time of each attempt. Libraries such as Resilience4j in Java provide breakers ready made.

## A mistake to avoid

Retrying a "wrong password" or "invalid input" error only repeats the same failure. Retry what might succeed next time.

## In a real system

Decide what the user sees when a part is unavailable. A shop can hide recommendations and still take orders. That is graceful degradation. In an interview, after drawing the happy path, point at each arrow and ask: what if this is slow? Not "down", slow, which is usually harder to handle.
