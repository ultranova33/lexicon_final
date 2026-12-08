---
{
 "title": "Add a server without reshuffling everything",
 "topic": "Consistent hashing",
 "slug": "consistent-hashing",
 "track": "sd",
 "order": 21,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "You add one cache server and suddenly the database falls over. Why?",
 "byte": "With plain modulo hashing, adding one server can move most of your keys.",
 "teaser": "Next stop: caching strategies.",
 "explain": "why consistent hashing moves only a few keys when servers change",
 "sources": [
  {
   "title": "Wikipedia: Consistent hashing",
   "url": "https://en.wikipedia.org/wiki/Consistent_hashing"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Hash",
   "def": "A function that turns data into a fixed size number."
  }
 ],
 "quiz": [
  {
   "q": "On the ring, a key belongs to",
   "options": [
    "Every server",
    "The next server clockwise",
    "A random server"
   ],
   "answer": 1,
   "why": "Walk forward until you meet one."
  },
  {
   "q": "Virtual nodes help by",
   "options": [
    "Encrypting data",
    "Spreading load more evenly",
    "Removing the hash"
   ],
   "answer": 1,
   "why": "Each server holds many small pieces of the ring."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Keys are placed with hash(key) % 4. You change to 5 servers. Roughly how many keys stay put?",
    "options": [
     "About 80 percent",
     "About 20 percent",
     "All of them"
    ],
    "answer": 1,
    "why": "Only keys with the same remainder for 4 and 5 stay."
   }
  }
 ],
 "checked": false
}
---

You have data spread over several cache servers. How do you decide which server holds which key?

## The obvious way, and its problem

`server = hash(key) % n` works until `n` changes. Then ==most keys point somewhere new==, the cache misses all at once, and the database takes the full load.

## Think of a round table

Imagine servers seated around a circular table. Each parcel is placed at a spot on the edge and handed to the next person clockwise. When someone new sits down, only the parcels just before that seat change hands.

## How it works

1. Hash each server to a point on a ring of numbers.
2. Hash each key onto the same ring.
3. Walk clockwise to the first server.

==Adding a server takes keys only from its neighbour.== Removing one passes its keys to the next.

{{predict}}

## Virtual nodes

With only a few points, some servers get huge arcs. So each server is placed many times under different names. The load evens out, and a stronger machine can be given more points.

## In code

```
points = sorted(hash(s + str(i)) for s in servers
                for i in range(100))
i = bisect(points, hash(key)) % len(points)
```

Keep a map from each point back to its server.

## Try it

Place 10,000 keys on 4 servers with modulo, then 5, and count how many moved. Repeat with a ring and compare. The difference is easy to see.

## A mistake to avoid

Every client must use the same hash function and the same server list. If two applications disagree, they look for one key in different places and the hit rate quietly drops. Avoid language defaults that change between runs, such as Python's `hash()` for strings, and use a stable one.

## In a real system

You meet this idea in distributed caches and in databases that partition data. It does not fix a **hot key**: if one celebrity profile gets most of the traffic, one server still suffers. For that you copy the key to several servers or cache it closer to the application.
