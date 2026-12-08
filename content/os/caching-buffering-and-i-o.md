---
{
 "title": "Hiding slow devices",
 "topic": "Caching, buffering and I/O",
 "slug": "caching-buffering-and-i-o",
 "track": "os",
 "order": 15,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "You saved a file and pulled the pen drive. Why was it empty?",
 "byte": "\"Free\" memory on Linux is often busy doing you a favour as file cache.",
 "teaser": "Last stop on this track. Try e-commerce next.",
 "explain": "how buffers, caches and interrupts hide slow I/O",
 "sources": [
  {
   "title": "Linux man pages: fsync",
   "url": "https://man7.org/linux/man-pages/man2/fsync.2.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Interrupt",
   "def": "A signal that makes the processor pause and handle an event."
  }
 ],
 "quiz": [
  {
   "q": "With DMA, large data moves",
   "options": [
    "Through the keyboard",
    "Between device and memory without the CPU copying each byte",
    "Only at boot"
   ],
   "answer": 1,
   "why": "The CPU is freed for other work."
  },
  {
   "q": "The page cache keeps",
   "options": [
    "Deleted accounts",
    "Passwords in files",
    "Recently used file data in RAM"
   ],
   "answer": 2,
   "why": "Repeat reads become fast."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A program writes a file and the call returns. Is the data surely on disk?",
    "options": [
     "Yes, always",
     "It is never saved",
     "Not necessarily, it may still be in memory"
    ],
    "answer": 2,
    "why": "The system often writes it out later."
   }
  }
 ],
 "checked": false
}
---

Devices are enormously slower than the processor. The operating system works hard so you rarely notice.

## Think of a restaurant

A waiter takes several orders before walking to the kitchen: **buffering**. Popular snacks are kept ready at the counter: **caching**. A bell rings when a dish is ready, so nobody stands staring: **interrupts**.

## Buffer and cache

A **buffer** holds data in transit, smoothing differences in speed or size. A **cache** keeps a copy so the next request is faster. The **page cache** uses spare RAM for file data, and gives it back when programs need memory.

## Write back

A `write` often only copies data into memory and returns. The system flushes it to the device later. This is fast, and it is also why ==removing a drive without ejecting can lose data==. To insist, a program calls `fsync`.

{{predict}}

## How the CPU learns a device is done

- **Polling:** keep asking. Wasteful, unless events are very frequent.
- **Interrupts:** the device signals when ready.
- **DMA:** a controller moves a block of data to memory itself and interrupts at the end.

## Blocking and non blocking

A blocking read waits. Non blocking and asynchronous I/O let one thread manage many connections, using facilities like `epoll` on Linux. This is ==how event loop servers handle thousands of clients==.

## Try it

Run `free -h` and read the `buff/cache` column. Then time reading a large file twice. The second run is usually much faster because it comes from memory.

## For your own programs

Read and write in reasonably large chunks, since one call per byte is slow. If losing data matters, ==flush deliberately== and understand that safety costs speed. Databases live on this line: they call `fsync` on their logs before telling you a transaction is committed.
