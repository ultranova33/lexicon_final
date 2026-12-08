---
{
 "title": "When timing decides the answer",
 "topic": "Race conditions and critical sections",
 "slug": "race-conditions-and-critical-sections",
 "track": "os",
 "order": 6,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Two threads each add 1 a million times. The total is not two million. Why?",
 "byte": "count++ looks like one step. To the processor it is usually three.",
 "teaser": "Next stop: mutexes, semaphores and monitors.",
 "explain": "what a race condition is and what a critical section needs",
 "sources": [
  {
   "title": "Wikipedia: Race condition",
   "url": "https://en.wikipedia.org/wiki/Race_condition"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Atomic",
   "def": "Happens as one indivisible step."
  }
 ],
 "quiz": [
  {
   "q": "A critical section is",
   "options": [
    "Code that accesses shared data and must not overlap",
    "A comment",
    "The most important feature"
   ],
   "answer": 0,
   "why": "Only one thread should be inside."
  },
  {
   "q": "Mutual exclusion means",
   "options": [
    "At most one thread in the critical section at a time",
    "Threads never run",
    "All threads enter together"
   ],
   "answer": 0,
   "why": "It is the first requirement."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Balance is 100. Two withdrawals of 80 each check \"balance >= 80\" before either subtracts. What can happen?",
    "options": [
     "Only one is allowed",
     "Both are rejected",
     "Both are allowed"
    ],
    "answer": 2,
    "why": "Both checks passed on the old value."
   }
  }
 ],
 "checked": false
}
---

A **race condition** is when the result depends on which thread happens to get there first.

## Think of a shared notebook

Two people read "5", each adds one in their head, and each writes "6". Two additions, one recorded. Neither did anything wrong alone.

## Under the hood

`count++` is roughly:

1. Load `count` into a register.
2. Add one.
3. Store it back.

If another thread runs between steps 1 and 3, ==one update is lost==.

## The critical section

The part touching shared data is the **critical section**. A good solution gives:

- **Mutual exclusion:** one at a time.
- **Progress:** if nobody is inside, a waiting thread can enter.
- **Bounded waiting:** no one waits forever.

{{predict}}

That is **check then act**, a very common race.

## Fixes

```
synchronized (lock) {
    count++;
}
```

or use an atomic type such as `AtomicInteger`. In a database, make the check and change one statement:

```
UPDATE account SET bal = bal - 80
WHERE id = 1 AND bal >= 80;
```

## Try it

Write the two thread counter in Java or C++, run it several times and watch the totals differ. Then add the lock. Tools such as ThreadSanitizer, built into GCC and Clang with `-fsanitize=thread`, report data races.

## Not only threads

Two browser tabs, two web requests or two servers can race in the same way. A user who double clicks "redeem coupon" may send both requests before either has marked the coupon used.

## Why they are nasty

==Races often hide during testing and appear under load==, because they depend on exact timing. Adding print statements can even make them vanish. So prevent them by design: share less, make data immutable, and protect every access to shared changing data, including reads. Across multiple servers a language lock is useless, and you need the database or another shared system to decide who wins.
