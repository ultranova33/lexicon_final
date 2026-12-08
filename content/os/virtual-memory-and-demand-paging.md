---
{
 "title": "How your RAM pretends to be bigger",
 "topic": "Virtual memory and demand paging",
 "slug": "virtual-memory-and-demand-paging",
 "track": "os",
 "order": 11,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your apps want more memory than your laptop has. Why has it not crashed?",
 "byte": "When a program asks for memory, Linux may not really hand it over until the program writes to it.",
 "teaser": "Next stop: page replacement, or who gets thrown out first.",
 "explain": "how virtual memory and demand paging work",
 "sources": [
  {
   "title": "Linux kernel docs: Memory management concepts",
   "url": "https://docs.kernel.org/admin-guide/mm/concepts.html"
  }
 ],
 "glossary": [
  {
   "term": "Page",
   "def": "A fixed size block of memory that the system manages as one unit."
  },
  {
   "term": "TLB",
   "def": "A small CPU cache of recent address translations."
  }
 ],
 "quiz": [
  {
   "q": "What translates a virtual address into a physical one?",
   "options": [
    "The compiler alone",
    "The hard disk",
    "The CPU, using page tables"
   ],
   "answer": 2,
   "why": "Page tables hold the mapping and the TLB caches it."
  },
  {
   "q": "Reclaim cannot free enough memory. What can happen next?",
   "options": [
    "Your files are deleted",
    "The OOM killer ends a process",
    "RAM grows"
   ],
   "answer": 1,
   "why": "Ending a task lets the rest of the system carry on."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A program asks for a large block of fresh memory and only reads from it. What does Linux do first?",
    "options": [
     "Points it at a page of zeros",
     "Fills that much RAM",
     "Writes it to disk"
    ],
    "answer": 0,
    "why": "Real pages are handed out when you write."
   }
  }
 ],
 "checked": false
}
---

A browser, a code editor, a video call. Add up what they ask for and it can be more than the RAM you own. It can still work, because ==programs never use real RAM addresses directly==.

## A hostel with flexible room numbers

Every student is told "your room is 101". A warden quietly maps each 101 to a different real room, so nobody walks into anyone else's. The analogy breaks because memory is mapped in small blocks, not whole rooms.

## How it works

1. Each program uses **virtual addresses**.
2. Memory is cut into **pages**. **Page tables** record which physical page backs each virtual one.
3. The CPU translates addresses and keeps recent answers in the **TLB**.
4. This also protects programs from each other.

{{predict}}

## Lazy on purpose

With **demand paging**, ==memory arrives only when used==. For fresh memory such as your heap, a first read just points to a page of zeros. A real page is allocated on the first write.

## When RAM runs short

The kernel **reclaims** pages. Cached file data can be dropped, after saving any changes. Memory that belongs to no file can be moved to **swap** space on disk. A background worker, `kswapd`, starts early. If memory gets critically low, programs are stalled while pages are freed, and you feel the machine freeze.

If reclaiming still is not enough, the **OOM killer** picks a process and ends it.

## Try it with real tools

On Linux, run `free -h` to see RAM, cache and swap. Run `vmstat 1` and watch the `si` and `so` columns: constant swapping in and out means you are short of memory. On Windows, open Task Manager, then Performance, then Memory.

## At scale

Servers with lots of memory can spend real time on address translation. Linux supports **huge pages**, such as 2 MB or 1 GB on x86, so one TLB entry covers far more memory.

Put together: each process gets its own address space, memory is handed out only when used, and the OOM killer is the last resort.
