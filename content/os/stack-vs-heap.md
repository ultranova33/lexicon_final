---
{
 "title": "Where your variables live",
 "topic": "Stack vs heap",
 "slug": "stack-vs-heap",
 "track": "os",
 "order": 20,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "One function calls itself forever and the program crashes. Which memory ran out?",
 "byte": "The stack cleans itself up when a function returns. The heap waits to be told.",
 "teaser": "Next stop: garbage collection.",
 "explain": "the difference between stack and heap memory",
 "sources": [
  {
   "title": "Operating Systems: Three Easy Pieces",
   "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  }
 ],
 "glossary": [
  {
   "term": "Stack",
   "def": "Memory for function calls, freed automatically on return."
  },
  {
   "term": "Heap",
   "def": "Memory for data that can outlive the function that created it."
  }
 ],
 "quiz": [
  {
   "q": "Which memory is freed automatically when a function returns?",
   "options": [
    "Its stack frame",
    "Every heap object",
    "The program's code"
   ],
   "answer": 0,
   "why": "The stack pointer simply moves back."
  },
  {
   "q": "What is a memory leak?",
   "options": [
    "Water in the computer",
    "Memory that is no longer needed but never released",
    "A variable with a short name"
   ],
   "answer": 1,
   "why": "The program's footprint keeps growing."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A recursive function has no stopping condition. What is the likely error?",
    "options": [
     "Disk full",
     "Network timeout",
     "Stack overflow"
    ],
    "answer": 2,
    "why": "Each call adds a frame until the stack's space is gone."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A running program mostly keeps its data in two places, and they behave very differently.

{{predict}}

## The stack

Each function call gets a **frame** holding its local variables and where to return. Frames pile up like plates and come off in reverse order.

- Allocation is nearly free: move one pointer.
- Freeing is automatic on return.
- Size is limited, often a few megabytes per thread.

## The heap

The **heap** is for data whose size is unknown in advance or that must live on after the function ends. You request it with `malloc` or `new`, and you or a garbage collector give it back.

- Flexible and large.
- Slower to allocate.
- Can become fragmented.

==Stack lifetime follows function calls, heap lifetime follows your decisions==.

## Two classic failures

**Stack overflow**: deep or endless recursion, or a huge local array. Turn deep recursion into a loop with your own stack held on the heap.

**Memory leak**: heap data that is never released. In C you forgot `free`. In managed languages you still hold a reference, such as a list that only ever grows.

## In C, also beware

- Using memory after freeing it.
- Returning the address of a local variable, which stops being valid on return.
- Writing past the end of a buffer, a source of serious security holes.

## In other languages

In Java or Python, objects mostly live on the heap, and local variables hold references to them. Passing an object to a function passes a reference, so changes made inside can be visible outside. ==Knowing what is shared explains many surprising bugs==.

## Observe it

Watch your program's memory over a long run. A sawtooth that returns to the same floor is healthy. A floor that keeps rising is worth investigating with a memory profiler, which shows what is being held and by whom.
