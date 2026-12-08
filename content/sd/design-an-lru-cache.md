---
{
 "title": "Design an LRU cache",
 "topic": "Design an LRU cache",
 "slug": "design-an-lru-cache",
 "track": "sd",
 "order": 12,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Find an item and move it to the front, both in constant time. How?",
 "byte": "Two simple structures together do what neither can do alone.",
 "teaser": "Next stop: design an elevator system.",
 "explain": "why an LRU cache pairs a hash map with a doubly linked list",
 "sources": [
  {
   "title": "Python docs: functools.lru_cache",
   "url": "https://docs.python.org/3/library/functools.html#functools.lru_cache"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Eviction",
   "def": "Removing an item to make room."
  }
 ],
 "quiz": [
  {
   "q": "The hash map gives you",
   "options": [
    "Sorting",
    "Quick lookup by key",
    "The usage order"
   ],
   "answer": 1,
   "why": "It points straight to the node."
  },
  {
   "q": "Why a doubly linked list?",
   "options": [
    "A node can be removed in constant time",
    "It sorts keys",
    "It uses no memory"
   ],
   "answer": 0,
   "why": "You know both neighbours."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A cache of size 2 gets put(a), put(b), get(a), put(c). Which key is evicted?",
    "options": [
     "a",
     "b",
     "c"
    ],
    "answer": 1,
    "why": "Reading a made it recent, so b is the oldest."
   }
  }
 ],
 "checked": false
}
---

A cache has limited room. **Least recently used** says: when full, drop what has not been touched for the longest.

## Think of a pile of notes on your desk

Whatever you use goes back on top. When the pile is too tall, the bottom sheet goes. A computer needs a way to find a sheet without digging.

## The two structures

1. A **hash map** from key to list node.
2. A **doubly linked list** ordered by recent use.

`get` finds the node and moves it to the front. `put` adds at the front, and if over capacity, removes the tail and deletes its key from the map.

{{predict}}

## In Python

```
from collections import OrderedDict

class LRU:
    def __init__(self, cap):
        self.cap, self.d = cap, OrderedDict()
    def get(self, k):
        if k not in self.d: return None
        self.d.move_to_end(k)
        return self.d[k]
    def put(self, k, v):
        self.d[k] = v
        self.d.move_to_end(k)
        if len(self.d) > self.cap:
            self.d.popitem(last=False)
```

Interviewers often ask you to build it without `OrderedDict`, so practise the linked list version with dummy head and tail nodes.

## Try it

Decorate a slow recursive function with `functools.lru_cache` and print `cache_info()` to see hits and misses.

## Why one structure is not enough

With only a hash map you find a key quickly but have no idea which is oldest. With only a list you know the order but must walk it to find a key. Combining them costs extra memory for two pointers per entry, and buys ==constant time on average for both operations==.

The usual bugs are small: forgetting to remove the evicted key from the map, or updating an existing key without moving it to the front. Write a test for each. Then test capacity one, where head and tail logic is most likely to break.

## What strong answers add

With several threads, ==even `get` changes the list, so it needs a lock==. Splitting the cache into shards, each with its own lock, reduces waiting. Mention that LRU struggles when a big one time scan pushes out useful items, which is why some systems consider how often an item is used as well.
