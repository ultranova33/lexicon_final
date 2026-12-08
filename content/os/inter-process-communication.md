---
{
 "title": "How separate programs pass notes",
 "topic": "Inter-process communication",
 "slug": "inter-process-communication",
 "track": "os",
 "order": 17,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Processes cannot read each other's memory. So how does one hand data to another?",
 "byte": "The pipe symbol in your terminal connects two processes through the kernel.",
 "teaser": "Next stop: fork and exec, how new processes are born.",
 "explain": "the main ways processes exchange data",
 "sources": [
  {
   "title": "Operating Systems: Three Easy Pieces",
   "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  },
  {
   "title": "Linux manual: pipes",
   "url": "https://man7.org/linux/man-pages/man7/pipe.7.html"
  }
 ],
 "glossary": [
  {
   "term": "IPC",
   "def": "Inter-process communication, the ways processes exchange data."
  },
  {
   "term": "Shared memory",
   "def": "A region mapped into more than one process."
  }
 ],
 "quiz": [
  {
   "q": "Which is usually fastest for large data between processes on one machine?",
   "options": [
    "Shared memory",
    "Email",
    "Writing and reading a file on a USB stick"
   ],
   "answer": 0,
   "why": "After setup, no copying through the kernel is needed."
  },
  {
   "q": "Which can connect processes on different machines?",
   "options": [
    "Anonymous pipes",
    "Sockets",
    "Shared memory"
   ],
   "answer": 1,
   "why": "Sockets work across a network."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two processes write to the same shared memory with no coordination. What is the risk?",
    "options": [
     "The memory becomes faster",
     "Nothing can go wrong",
     "A race condition that corrupts data"
    ],
    "answer": 2,
    "why": "Shared memory needs a lock or similar to take turns."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Each process gets its own private memory. That protects programs from each other, and it means cooperation needs a channel. These channels are called **inter-process communication**, or IPC.

{{predict}}

## Pipes

A **pipe** is a one way stream of bytes from one process to another.

```
cat access.log | grep 500 | wc -l
```

Three programs run together. Each reads what the previous one writes. If the reader is slow, the pipe fills and the writer pauses, which is free flow control. A **named pipe** lets unrelated processes meet through a path.

## Message queues

Instead of a raw stream, you send whole messages that are received one by one. Handy when boundaries matter.

## Shared memory

The kernel maps the same physical memory into two processes. Writing in one is visible in the other. ==It is the fastest option and the easiest to get wrong==, because you must add your own synchronisation, such as semaphores.

## Sockets

Sockets work on one machine or across a network. Many databases and local services listen on a socket, and the code barely changes when the other end moves to another server.

## Signals

A **signal** is a small notification, such as "please stop". It carries almost no data.

## Files

Writing a file for another program to read is crude but useful. Beware of reading while it is half written: write to a temporary name and then rename it.

## Choosing

- Chain command line tools: pipes.
- Huge data, same machine: shared memory.
- Might move to another machine: sockets.
- Just a nudge: a signal.

==Copying data is safe and simple, sharing it is fast and demands care==. The same trade-off returns when you design services that talk over a network, where sharing memory is not an option and every exchange is a message.
