---
{
 "title": "The fastest query is the one you skip",
 "topic": "Caching strategies",
 "slug": "caching-strategies",
 "track": "sd",
 "order": 22,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A huge crowd opens the same result page. Must the database answer every time?",
 "byte": "Adding a cache can create a new way for your site to go down.",
 "teaser": "Next stop: message queues, for work that can wait.",
 "explain": "how cache-aside works and what can go wrong",
 "sources": [
  {
   "title": "AWS Builders’ Library: Caching challenges and strategies",
   "url": "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies"
  }
 ],
 "glossary": [
  {
   "term": "Hit ratio",
   "def": "The share of requests answered from the cache."
  },
  {
   "term": "TTL",
   "def": "How long a cached item is trusted before it expires."
  }
 ],
 "quiz": [
  {
   "q": "In cache-aside, who fills the cache on a miss?",
   "options": [
    "The user",
    "The application code",
    "The database by itself"
   ],
   "answer": 1,
   "why": "The app reads the database, then stores the result."
  },
  {
   "q": "What does request coalescing do?",
   "options": [
    "Doubles the TTL",
    "Deletes the cache",
    "Lets one request fetch while others wait"
   ],
   "answer": 2,
   "why": "One trip to the database instead of many."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A popular item expires and a crowd of requests miss at once. What reaches the database?",
    "options": [
     "Only writes",
     "Possibly all of those requests",
     "Nothing"
    ],
    "answer": 1,
    "why": "This is called the thundering herd."
   }
  }
 ],
 "checked": false
}
---

Reading from memory is far quicker than asking a busy database. A **cache** keeps recent answers close. It helps when the same data is asked for again and again, and ==a slightly old answer is acceptable==.

## Your desk and the library

Books you use daily stay on your desk. The rest stay in the library. The desk is small, and the copy on it can be out of date.

## Three common strategies

1. **Cache-aside:** check the cache. On a miss, read the database and save the result.
2. **Write-through:** every write goes through the cache to the database. Fresher reads, slower writes.
3. **Write-back:** write to the cache first and the database later. Fast, but data can be lost if the cache dies.

When the cache is full, something must go. **LRU**, least recently used, is a common choice.

{{predict}}

## When caching bites

If a popular key expires, or a new empty cache starts up, a crowd of requests lands on the database together. This **thundering herd** can be eased with **request coalescing**, where only one request fetches each missing item.

An Amazon engineer also describes a **soft and hard TTL**: try to refresh after the soft limit, but if the source is failing, keep serving the old copy until the hard limit.

Remember errors for a short while too. Otherwise every request for a missing item hits the database again. This is **negative caching**.

## Real tools

**Redis** and **Memcached** are shared caches that all your servers can use. An in-process map is faster, but each server then holds its own, possibly different, copy.

With Redis installed, open `redis-cli`:

```
SET result:CS21B1042 "pass" EX 60
GET result:CS21B1042
TTL result:CS21B1042
```

## At scale

Ask what happens when the cache is empty or down. If the database cannot survive that, you depend on the cache more than you think. Load test with it switched off.

==Start with cache-aside==, pick the TTL by how stale you can afford to be, and plan for the herd before it arrives.
