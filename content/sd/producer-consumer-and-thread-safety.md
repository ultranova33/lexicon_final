---
{
 "title": "The kitchen window problem",
 "topic": "Producer consumer and thread safety",
 "slug": "producer-consumer-and-thread-safety",
 "track": "sd",
 "order": 9,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Orders arrive faster than they are cooked. Where do they wait?",
 "byte": "An unlimited queue does not solve overload. It delays the crash.",
 "teaser": "Next stop: design a parking lot.",
 "explain": "how a bounded queue connects producers and consumers safely",
 "sources": [
  {
   "title": "Java docs: BlockingQueue",
   "url": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Thread safe",
   "def": "Behaves correctly even when many threads use it at once."
  }
 ],
 "quiz": [
  {
   "q": "count++ from many threads is",
   "options": [
    "Not safe, it is several steps",
    "Only slow",
    "Always safe"
   ],
   "answer": 0,
   "why": "Read, add and write can interleave."
  },
  {
   "q": "A bounded queue provides",
   "options": [
    "Sorting",
    "Back pressure",
    "Encryption"
   ],
   "answer": 1,
   "why": "Fast producers are made to wait."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The queue is full and a producer calls put() on a blocking queue. What happens?",
    "options": [
     "The queue doubles",
     "The producer waits",
     "The item is dropped"
    ],
    "answer": 1,
    "why": "That waiting slows the producer to the consumer's pace."
   }
  }
 ],
 "checked": false
}
---

One part of a program creates work. Another does it. They run at different speeds, so something must sit between them.

## Think of a canteen window

Order slips go on a spike with limited room. If it is full, the cashier waits. If it is empty, the cook waits. Software threads, unlike people, need that waiting written for them.

## How it works

Producers put items into a shared **bounded queue**. Consumers take them out. ==The queue handles locking and waiting.==

```
BlockingQueue<Order> q = new ArrayBlockingQueue<>(100);

// producer thread
q.put(order);      // waits if full

// consumer thread
Order o = q.take(); // waits if empty
```

{{predict}}

## Why not a plain list

Two threads changing an ordinary list can corrupt it or take the same item. Use thread safe structures such as `ConcurrentHashMap` and `AtomicInteger`, or guard shared data with a lock. Hold locks briefly, and take multiple locks in the same order everywhere to avoid deadlock.

## Try it

Run one fast producer and one slow consumer with a queue of size 5. Print on every put and take, and watch the producer start waiting.

## A mistake to avoid

==Never check and then act on shared data as two separate steps.== `if (!q.isEmpty()) q.take()` can pass the check and then wait anyway, because another consumer took the last item in between. Use the single operation that does both, such as `take()` or `poll()`.

Decide how many consumers you need from the kind of work. Heavy calculation gains little beyond the number of processor cores. Work that mostly waits on a network can use many more.

## In a real codebase

This is a favourite machine coding task. Cover shutdown too: how consumers learn there is no more work, often with a special "stop" item. Across machines the queue becomes Kafka or RabbitMQ, and the same questions return: what happens when it fills, and what if a consumer dies halfway through an item.
