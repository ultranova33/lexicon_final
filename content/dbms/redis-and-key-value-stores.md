---
{
 "title": "The database that lives in memory",
 "topic": "Redis and key-value stores",
 "slug": "redis-and-key-value-stores",
 "track": "dbms",
 "order": 24,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "The same product page is requested ten thousand times a minute. Ask the database each time?",
 "byte": "Redis answers from memory, and a key can be told to expire by itself.",
 "teaser": "Next stop: OLTP vs OLAP, two very different jobs.",
 "explain": "when a key-value store helps and what can go wrong with a cache",
 "sources": [
  {
   "title": "Redis documentation",
   "url": "https://redis.io/docs/latest/"
  }
 ],
 "glossary": [
  {
   "term": "Key-value store",
   "def": "A database that looks things up by a unique key."
  },
  {
   "term": "TTL",
   "def": "Time to live, after which a key disappears."
  }
 ],
 "quiz": [
  {
   "q": "What is Redis mainly keeping data in?",
   "options": [
    "Paper",
    "Memory",
    "Only the processor"
   ],
   "answer": 1,
   "why": "That is why it is so quick."
  },
  {
   "q": "What is a cache miss?",
   "options": [
    "The server has crashed",
    "A wrong password",
    "The key is not there, so you fetch from the source"
   ],
   "answer": 2,
   "why": "The result is then usually stored for next time."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A cached price is updated in the main database but the cache key still has an hour to live. What do users see?",
    "options": [
     "The old price until it expires or is removed",
     "Always the new price",
     "An empty page"
    ],
    "answer": 0,
    "why": "A cache does not know about changes unless told."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **key-value store** is a giant dictionary: give a key, get a value. **Redis** is a popular one that keeps data in memory, so replies are very fast.

{{predict}}

## Cache aside

The most common pattern:

```
value = cache.get("product:42")
if value is None:
    value = database.load(42)
    cache.set("product:42", value, ttl=300)
```

Most requests never touch the main database.

## More than strings

Redis has useful structures:

- **Counters** with `INCR`, handy for rate limiting.
- **Hashes** for the fields of an object.
- **Sorted sets** for leaderboards.
- **Lists** and **streams** for queues.

Single commands are atomic, so two clients cannot half increment a counter.

## Staleness

A cache holds a copy. When the original changes, delete the key or accept old data until the **TTL** expires. ==Decide how stale each kind of data may be==. A product description can lag a minute; a bank balance should not.

## Stampedes

When a popular key expires, thousands of requests may miss at once and hit the database together. Adding a little random time to each TTL, or letting only one request rebuild the value, softens this.

## Do not rely on it blindly

Memory is limited, so Redis can be set to evict old keys when full. It can persist to disk, but the settings decide how much a crash may lose. ==Treat a cache as something you can lose and rebuild==, unless you have configured and tested it as a real store.

## A rate limiter in two lines

Increment a key such as `hits:user42:1015`, where the last part is the current minute, and set it to expire after a minute or two. If the count passes your limit, refuse the request. Because the increment is atomic, many servers can share the same counter safely.

## Check that it helps

Track the hit rate. A cache that rarely finds what it is asked for adds complexity and little speed.

## Keep it private

Never expose Redis directly to the internet. Require authentication, and name keys clearly, such as `session:abc`, so you can understand what is in there later.
