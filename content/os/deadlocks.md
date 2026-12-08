---
{
 "title": "Everyone waiting, forever",
 "topic": "Deadlocks",
 "slug": "deadlocks",
 "track": "os",
 "order": 8,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "You have the pen and want my paper. I have the paper and want your pen. Now what?",
 "byte": "A program in deadlock often uses no processor at all. It just sits there.",
 "teaser": "Next stop: logical and physical addresses.",
 "explain": "the four conditions for deadlock and how to break one",
 "sources": [
  {
   "title": "Wikipedia: Deadlock",
   "url": "https://en.wikipedia.org/wiki/Deadlock_(computer_science)"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Resource",
   "def": "Something a thread must hold to proceed, such as a lock."
  }
 ],
 "quiz": [
  {
   "q": "Which is NOT one of the four conditions?",
   "options": [
    "Circular wait",
    "Round robin scheduling",
    "Mutual exclusion"
   ],
   "answer": 1,
   "why": "The four are mutual exclusion, hold and wait, no preemption and circular wait."
  },
  {
   "q": "The Banker's algorithm is used for",
   "options": [
    "Avoidance",
    "Sorting",
    "Encryption"
   ],
   "answer": 0,
   "why": "It grants requests only if a safe state remains."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Every thread always locks A before B. Can these two locks deadlock each other?",
    "options": [
     "No, a cycle cannot form",
     "Yes, easily",
     "Only on Sundays"
    ],
    "answer": 0,
    "why": "A fixed order removes circular wait."
   }
  }
 ],
 "checked": false
}
---

A **deadlock** is a set of threads where each waits for something another in the set holds.

## Think of a narrow bridge

Two cars enter from opposite ends and meet in the middle. Neither can go forward and neither will back up.

## The four conditions

All must hold at once:

1. **Mutual exclusion:** a resource is held by one at a time.
2. **Hold and wait:** holding one while asking for another.
3. **No preemption:** it cannot be taken away.
4. **Circular wait:** A waits for B, B waits for A, possibly through a longer chain.

==Break any one and deadlock cannot happen.==

```
// thread 1          // thread 2
lock(a); lock(b);    lock(b); lock(a);
```

## Strategies

- **Prevention:** design a condition away, most often by ordering locks.
- **Avoidance:** the **Banker's algorithm** grants a request only if everyone could still finish.
- **Detection and recovery:** let it happen, find the cycle, abort someone. Databases do this.
- **Ignore:** many operating systems leave it to applications.

{{predict}}

## Related troubles

**Livelock:** threads keep reacting to each other and make no progress, like two people stepping aside the same way. **Starvation:** one thread never gets its turn.

## Try it

Write the two thread example in Java with a short sleep between the locks. It hangs. Run `jstack` with the process ID: the JVM reports the deadlock and names the threads. Then fix the order and run again.

## Spotting it on paper

Draw each thread and resource as a dot. Point an arrow from a resource to the thread holding it, and from a thread to the resource it wants. A loop is your warning sign.

## In real code

==Take locks in one agreed order==, hold as few as you can, and use `tryLock` with a timeout where possible so a thread can give up and retry. In databases, update rows in a consistent order, and be ready for the database to cancel one transaction with a deadlock error: your code should retry it.
