---
{
 "title": "When everyone arrives at once",
 "topic": "Flash sales and Tatkal",
 "slug": "flash-sales-and-tatkal",
 "track": "ecommerce",
 "order": 8,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Booking opens at 10:00:00. At 10:00:01 the site is on its knees. Why?",
 "byte": "A waiting room that feels annoying may be what keeps the site standing.",
 "teaser": "Next stop: gateways against processors.",
 "explain": "how to survive a sudden, predictable traffic spike",
 "sources": [
  {
   "title": "Microsoft: Queue based load levelling",
   "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling"
  },
  {
   "title": "Microsoft: Throttling pattern",
   "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Spike",
   "def": "A sudden jump in traffic far above normal."
  }
 ],
 "quiz": [
  {
   "q": "A virtual waiting room",
   "options": [
    "Makes the sale longer for fun",
    "Stores card numbers",
    "Admits users at a rate the system can handle"
   ],
   "answer": 2,
   "why": "It protects what is behind it."
  },
  {
   "q": "Autoscaling alone may fail because",
   "options": [
    "New servers take time to start",
    "Users dislike it",
    "Servers cannot be added at all"
   ],
   "answer": 0,
   "why": "For known spikes, scale in advance."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Only 100 items exist and a million people click. What should most requests hit?",
    "options": [
     "The orders database directly",
     "Cheap checks that say sold out quickly",
     "The payment gateway"
    ],
    "answer": 1,
    "why": "Reject early and cheaply."
   }
  }
 ],
 "checked": false
}
---

Flash sales and last minute train booking share a shape: huge demand, tiny supply, one precise start time.

## Think of a temple queue

Letting the whole crowd rush the door helps nobody. Barriers and tokens let people in at a pace the inside can manage.

## Where it breaks

Everyone refreshes together. Every request asks the same rows. Retries from slow pages add more load. Databases run out of connections, and payments time out half way.

## The defences

1. **Serve static pages from a CDN** so browsing costs almost nothing.
2. **Waiting room:** give tokens and admit users gradually.
3. **Rate limit** per user and block obvious bots.
4. **Hold stock count in a fast store** and reject early once gone.
5. **Queue orders** so the database works at a steady pace.
6. **Reserve with a timer** while the user pays.

{{predict}}

## Fairness and honesty

Bots can take stock before humans finish typing, so limits per account and checks matter. Tell people their position or that the item is sold out. ==A clear "no" is better than a spinner==, which just invites more refreshing.

## Degrade on purpose

Switch off recommendations, reviews and other extras during the peak, so ==checkout keeps its resources==.

## Try it

Use a load testing tool such as k6 or Apache JMeter against your **own** project only. Ramp up slowly, then suddenly, and watch what fails first. Never load test a site you do not own.

## In an interview

Start with numbers: how many users, how many items, how short a window. Then protect from the front: cache, queue, limit, and only then the database. State the invariant that must never break, ==no more sales than stock==, and show the single place that enforces it. I am describing common patterns here, not how any particular company runs its sale.
