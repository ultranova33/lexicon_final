---
{
 "title": "Tools for taking turns",
 "topic": "Mutexes, semaphores and monitors",
 "slug": "mutexes-semaphores-and-monitors",
 "track": "os",
 "order": 7,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Ten connections, a hundred threads wanting one. What controls the queue?",
 "byte": "A mutex has an owner. A semaphore only has a count.",
 "teaser": "Next stop: deadlocks.",
 "explain": "when to use a mutex, semaphore or monitor",
 "sources": [
  {
   "title": "Linux man pages: sem_overview",
   "url": "https://man7.org/linux/man-pages/man7/sem_overview.7.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Block",
   "def": "To pause a thread until something happens."
  }
 ],
 "quiz": [
  {
   "q": "A mutex should be released by",
   "options": [
    "The thread that locked it",
    "Any thread at all",
    "The compiler"
   ],
   "answer": 0,
   "why": "Ownership is part of its meaning."
  },
  {
   "q": "In a monitor, a condition variable is used to",
   "options": [
    "Create processes",
    "Wait until a condition holds",
    "Store passwords"
   ],
   "answer": 1,
   "why": "The lock is released while waiting."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A semaphore starts at 3. Five threads each call wait and none releases. How many are blocked?",
    "options": [
     "2",
     "0",
     "5"
    ],
    "answer": 0,
    "why": "Three get through, the other two wait."
   }
  }
 ],
 "checked": false
}
---

Knowing you need to take turns is half the job. These are the tools.

## Think of washrooms

A single washroom with one key: a **mutex**. A parking area with three free slots shown on a counter: a **semaphore**. A staffed counter where you wait to be called when your condition is met: a **monitor**.

## Mutex

Lock, do the work, unlock. Only the owner unlocks. Use it to protect shared data.

```
pthread_mutex_lock(&m);
balance += x;
pthread_mutex_unlock(&m);
```

## Semaphore

A counter with two operations: **wait** (decrease, block if none left) and **signal** (increase, wake a waiter). With a count of 1 it is binary. With a larger count it ==limits how many may proceed==, such as database connections. It can also be used by one thread to signal another.

{{predict}}

## Monitor

A lock bundled with the data and **condition variables**. Java's `synchronized` with `wait` and `notifyAll` is a form of this.

```
synchronized (q) {
  while (q.isEmpty()) q.wait();
  return q.remove();
}
```

Note `while`, not `if`: ==after waking, check the condition again==, because it may no longer hold.

## Spinlocks

A spinlock loops instead of sleeping. It suits very short waits on multiple cores, mostly inside kernels, and wastes time otherwise.

## Try it

Implement a bounded buffer with two semaphores, `empty` and `full`, plus a mutex. Swap the order of the semaphore wait and mutex lock and see the program hang. That is your next topic.

## A mistake to avoid

Using a semaphore as a lock and then releasing it from the wrong place can let two threads in at once, and nothing will complain.

## Good habits

Always release locks, using `finally` blocks or scoped helpers such as C++ `lock_guard`. Keep locked sections short and never wait on a network while holding one. Prefer ==ready made structures== like blocking queues and concurrent maps. Writing your own synchronisation is where subtle bugs live.
