---
{
 "title": "Many hands inside one program",
 "topic": "Threads: user vs kernel",
 "slug": "threads-user-vs-kernel",
 "track": "os",
 "order": 4,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your app downloads a file and the screen freezes. What is it missing?",
 "byte": "Threads in one process share memory. That is their power and their danger.",
 "teaser": "Next stop: CPU scheduling.",
 "explain": "how threads differ from processes and from each other",
 "sources": [
  {
   "title": "Linux man pages: pthreads",
   "url": "https://man7.org/linux/man-pages/man7/pthreads.7.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Thread",
   "def": "One path of execution within a process."
  }
 ],
 "quiz": [
  {
   "q": "Threads of one process share",
   "options": [
    "The heap and open files",
    "Their stacks and registers as one",
    "Nothing"
   ],
   "answer": 0,
   "why": "Each thread has its own stack and registers."
  },
  {
   "q": "Most Linux and Windows threads you create are",
   "options": [
    "Invisible to the kernel",
    "Separate processes with no shared memory",
    "Mapped one to one to kernel threads"
   ],
   "answer": 2,
   "why": "The kernel schedules each one."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Under a pure many to one model, one user thread makes a blocking system call. What happens to the others?",
    "options": [
     "They move to another machine",
     "They keep running",
     "They all block"
    ],
    "answer": 2,
    "why": "The kernel sees only one thread."
   }
  }
 ],
 "checked": false
}
---

A process can have several **threads**, each running its own sequence of instructions in the same memory.

## Think of a kitchen

One kitchen, several cooks. They share the fridge and the stove, which is efficient. Each keeps their own place in their own recipe. And two cooks grabbing the same pan is a real problem.

## Shared and private

Shared: code, heap, global variables, open files. Private: ==stack, registers and program counter==.

## Who manages them

- **Kernel threads:** the operating system knows and schedules each one. They can run on different cores at once.
- **User threads:** a library or language runtime manages them inside the program. Very cheap to create and switch, but the kernel sees only the threads underneath.

Mapping models: many to one, one to one, and many to many. ==Linux and Windows typically use one to one.== Go's goroutines and Java's virtual threads are many to many: a huge number of light tasks run on a few kernel threads.

{{predict}}

## Concurrency and parallelism

**Concurrency** is dealing with several things in overlapping time. **Parallelism** is doing them at the same instant, which needs more than one core.

## In code

```
Thread t = new Thread(() -> download(url));
t.start();
// the main thread stays free for the screen
```

In CPython, the global interpreter lock has traditionally allowed only one thread to run Python code at a time, though newer versions offer a build without it. Threads still help there with waiting on input and output.

## Try it

On Linux, `ps -eLf` lists threads. Write a program that sums a huge range with one thread, then four, and time both.

## Rules of thumb

Use threads to keep an interface responsive or to overlap waiting. Prefer a **thread pool** over creating threads endlessly. And treat ==shared changing data as guilty until proven safe==: use locks, thread safe structures, or pass messages instead.
