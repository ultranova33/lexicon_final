---
{
 "title": "One thread, thousands of clients",
 "topic": "Event loops and non-blocking I/O",
 "slug": "event-loops-and-non-blocking-i-o",
 "track": "os",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "How can a single thread serve ten thousand connections without freezing?",
 "byte": "Most server time is spent waiting. An event loop refuses to wait idly.",
 "teaser": "Next stop: virtual machines.",
 "explain": "how non-blocking I/O and an event loop handle many connections",
 "sources": [
  {
   "title": "Madhur Ahuja: non-blocking I/O",
   "url": "https://www.madhur.co.in/blog/2025/09/01/non-blocking-io.html"
  },
  {
   "title": "Habr: blocking and non-blocking I/O and epoll",
   "url": "https://habr.com/en/articles/734040/"
  }
 ],
 "glossary": [
  {
   "term": "Blocking call",
   "def": "A call that stops the thread until the result is ready."
  },
  {
   "term": "epoll",
   "def": "A Linux facility that reports which connections are ready."
  }
 ],
 "quiz": [
  {
   "q": "What does a non-blocking read do when no data has arrived?",
   "options": [
    "Sleeps for ever",
    "Deletes the connection",
    "Returns immediately saying not ready"
   ],
   "answer": 2,
   "why": "The program can do other work meanwhile."
  },
  {
   "q": "What does await do?",
   "options": [
    "Pauses this function and lets others run until the result arrives",
    "Stops the whole computer",
    "Creates a new processor"
   ],
   "answer": 0,
   "why": "The thread returns to the event loop."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "In an event loop, one handler runs a heavy calculation for five seconds. What happens to other requests?",
    "options": [
     "They run at the same moment anyway",
     "They all wait",
     "They are completed by the disk"
    ],
    "answer": 1,
    "why": "One thread can only do one thing at a time."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A web server mostly waits: for a client to send data, for a database to answer, for a disk. A **blocking** call parks the whole thread while that happens.

{{predict}}

## A thread per connection

The simple design gives each client a thread. Easy to write, but thousands of threads cost memory and switching time.

## Ask to be told

With **non-blocking I/O**, a read returns immediately if nothing is there. The program then asks the kernel to watch many connections at once and report which are ready. On Linux this is **epoll**; other systems have kqueue or completion ports.

## The event loop

```
while true:
    events = wait_for_ready_connections()
    for event in events:
        run_its_handler(event)
```

One thread serves many clients because it only works on those with something to do. Node.js, nginx and Python's asyncio are built around this idea.

## Async and await

Writing handlers as nested callbacks gets messy. `async` and `await` let you write top to bottom:

```
const user = await db.find(id);
```

At `await`, the function steps aside and the loop runs something else.

## The golden rule

==Never block the event loop==. A long calculation, a synchronous file read or a slow loop freezes every client. Move heavy work to worker threads, a separate process or a job queue.

## Concurrency is not parallelism

An event loop juggles many tasks on one thread. It does not make a single calculation faster. For that you need more cores working at the same time.

## Picture a waiter

One waiter does not stand beside a table while the kitchen cooks. They take an order, hand it over and serve someone else until a dish is ready. The trouble starts only if the waiter sits down to cook a meal personally, because then every table is ignored.

## Waiting in parallel

If two requests do not depend on each other, start both and await them together, with `Promise.all` or `asyncio.gather`. ==Awaiting them one after another adds their waiting times==, a very common and easily fixed slowdown.
