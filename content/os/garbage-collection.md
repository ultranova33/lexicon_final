---
{
 "title": "The cleaner inside your program",
 "topic": "Garbage collection",
 "slug": "garbage-collection",
 "track": "os",
 "order": 21,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You create millions of objects in Java or Python and never free one. Who does?",
 "byte": "An object nothing can reach is garbage, and the runtime may reclaim it.",
 "teaser": "Next stop: event loops and non-blocking I/O.",
 "explain": "how garbage collection finds unused memory and what it costs",
 "sources": [
  {
   "title": "Operating Systems: Three Easy Pieces",
   "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  },
  {
   "title": "Python docs: the gc module",
   "url": "https://docs.python.org/3/library/gc.html"
  }
 ],
 "glossary": [
  {
   "term": "Reachable",
   "def": "Can still be found by following references from the program's live variables."
  },
  {
   "term": "Pause",
   "def": "Time when the program waits for the collector."
  }
 ],
 "quiz": [
  {
   "q": "What is the main weakness of pure reference counting?",
   "options": [
    "It cannot count",
    "Cycles keep each other alive",
    "It only works for numbers"
   ],
   "answer": 1,
   "why": "Each object in a cycle still has a reference."
  },
  {
   "q": "Why can memory still leak in a garbage collected language?",
   "options": [
    "The collector deletes code",
    "Collectors never run",
    "You keep references to things you no longer need"
   ],
   "answer": 2,
   "why": "Reachable objects cannot be reclaimed."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two objects refer to each other, and nothing else refers to them. Can a tracing collector free them?",
    "options": [
     "Yes, because neither is reachable",
     "No, never",
     "Only if you restart"
    ],
    "answer": 0,
    "why": "Tracing starts from live roots and never arrives at them."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

In C you free memory yourself. Many languages instead run a **garbage collector (GC)** that finds objects your program can no longer use.

{{predict}}

## Reference counting

Each object counts how many references point to it. At zero, it is freed at once. CPython works mainly this way. The weak spot: two objects pointing at each other never reach zero, so Python also runs a cycle collector.

## Tracing

Start from the **roots**, such as local variables and globals, follow every reference and mark what you reach. Everything unmarked is garbage. ==The question is not whether you are done with an object, but whether it can still be reached==.

## Generations

Most objects die young: a temporary string, a loop variable. Collectors split the heap into **generations** and sweep the young one often and cheaply. Survivors are moved to an older area that is checked less.

## The price

A collector uses processor time and may **pause** your program while it works. Modern collectors do much of the work alongside the program, but pauses can still show up as slow requests at the worst percentile.

Ways to reduce pressure:

- Create fewer short lived objects in hot loops.
- Stream large files instead of loading them whole.
- Give caches a size limit.

## Leaks still happen

A map that stores every user session and never removes any is reachable, so the collector must keep it. Forgotten event listeners do the same in browsers. ==Garbage collection frees what is unreachable, not what is useless==.

## Not just memory

Collectors manage memory, not files or connections. Close those explicitly, because nobody can promise when an object will be cleaned up.

## Investigate

When memory climbs, take two heap snapshots some minutes apart and compare which kinds of object grew. The tool will usually show the chain of references keeping them alive, which leads you to the line to fix.
