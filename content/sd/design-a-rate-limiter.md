---
{
 "title": "The bouncer that keeps an API alive",
 "topic": "Design a rate limiter",
 "slug": "design-a-rate-limiter",
 "track": "sd",
 "order": 11,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "One buggy script floods your API. How do you stop it without blocking everyone?",
 "byte": "Stripe advises running a new rate limiter silently before letting it block anyone.",
 "teaser": "Next stop: the LRU cache, a favourite machine coding round.",
 "explain": "how a token bucket rate limiter works",
 "sources": [
  {
   "title": "Stripe blog: Scaling your API with rate limiters",
   "url": "https://stripe.com/blog/rate-limiters"
  }
 ],
 "glossary": [
  {
   "term": "Rate limiter",
   "def": "A check that caps how often a user can call a service."
  },
  {
   "term": "Fail open",
   "def": "If the checker breaks, let requests through."
  }
 ],
 "quiz": [
  {
   "q": "In a token bucket, what happens when the bucket is empty?",
   "options": [
    "A new bucket is made",
    "The server sleeps",
    "The request is rejected"
   ],
   "answer": 2,
   "why": "Tokens refill over time."
  },
  {
   "q": "Which status code means \"too many requests\"?",
   "options": [
    "429",
    "404",
    "201"
   ],
   "answer": 0,
   "why": "429 tells the client to slow down."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The Redis server behind your limiter goes down. What should the API do?",
    "options": [
     "Reject every request",
     "Restart the whole API",
     "Let requests through"
    ],
    "answer": 2,
    "why": "A broken limiter should not take the product down with it. This is called failing open."
   }
  }
 ],
 "checked": false
}
---

Result day. One student writes a script that refreshes the portal nonstop. Everyone else sees a blank page. A **rate limiter** stops one caller from eating the whole server.

## Tokens at a food counter

You get a bucket of tokens. Each order costs one. New tokens drip in at a steady rate. You can spend a few quickly, but not forever.

## The token bucket

1. Keep a bucket for each user.
2. Add tokens at a fixed rate, up to a maximum.
3. Each request takes one token.
4. No token left: reject with **429 Too Many Requests**.

==The maximum size allows short bursts. The refill rate sets the long term limit.==

## Designing the classes

For a low level design round, keep it small. A `RateLimiter` interface with `allow(userId)`. A `TokenBucket` holding `tokens`, `capacity`, `refillRate` and `lastRefill`. A `BucketStore` that can live in memory or in Redis. Changing the algorithm then means writing one new class, which is the Strategy pattern.

Calculate the refill when a request arrives, from the time that has passed. No background timer needed.

{{predict}}

## How Stripe does it

Stripe has written that it uses token buckets stored in **Redis**. Besides a per user request limit, it caps how many requests one user can have in progress, and drops less important traffic when servers are overloaded, so that critical actions such as creating charges still work.

Its advice: fail open, keep a switch to turn limiters off, and first run each one silently to see what it would block.

## At scale

Many API servers share one count, so ==the check and the update must happen as one atomic step==. In Redis, a short Lua script does this. Otherwise two servers can both spend the last token.

## Try it

Look at the response headers of an API you use, such as GitHub's, for values showing how much quota remains. Then build the class yourself and unit test it with a fake clock.

In short, a token bucket allows bursts while holding the average rate, and shared counters must be updated atomically.
