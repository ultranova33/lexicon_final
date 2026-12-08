---
{
 "title": "Who gets thrown out",
 "topic": "Page replacement: FIFO and LRU",
 "slug": "page-replacement-fifo-and-lru",
 "track": "os",
 "order": 12,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "RAM is full and a new page is needed. Which one do you sacrifice?",
 "byte": "With FIFO, adding more memory can sometimes cause more page faults.",
 "teaser": "Next stop: file systems and inodes.",
 "explain": "how FIFO, LRU and optimal replacement differ",
 "sources": [
  {
   "title": "Wikipedia: Page replacement algorithm",
   "url": "https://en.wikipedia.org/wiki/Page_replacement_algorithm"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Page fault",
   "def": "A request for a page that is not currently in memory."
  }
 ],
 "quiz": [
  {
   "q": "The optimal algorithm replaces the page that",
   "options": [
    "Was used most recently",
    "Will not be used for the longest time",
    "Has the smallest number"
   ],
   "answer": 1,
   "why": "It needs knowledge of the future."
  },
  {
   "q": "Belady's anomaly can occur with",
   "options": [
    "FIFO",
    "LRU",
    "Optimal"
   ],
   "answer": 0,
   "why": "LRU and optimal do not suffer from it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Three frames, FIFO. References: 1 2 3 1 4. Which page is replaced when 4 arrives?",
    "options": [
     "1",
     "3",
     "2"
    ],
    "answer": 0,
    "why": "1 came in first, even though it was just used."
   }
  }
 ],
 "checked": false
}
---

When memory is full, loading a page means evicting another. A bad choice means fetching it back from disk soon, which is very slow.

## Think of a small desk

Your desk holds three books. A fourth is needed. Remove the one that has been there longest, or the one you have not opened lately?

## The algorithms

- **FIFO:** evict the oldest arrival. Easy, but may throw out a favourite.
- **Optimal:** evict the page whose next use is farthest away. Impossible in practice, useful as a yardstick.
- **LRU:** evict the page unused for the longest time. ==The recent past is used to guess the near future.==

{{predict}}

## A worked run

Three frames, references `1 2 3 1 4 1`. FIFO faults on 1, 2, 3, then 4 pushes out 1, so the final 1 faults again: five faults. LRU, when 4 arrives, evicts 2 because 1 was just used, so the final 1 is a hit: four faults.

## Approximating LRU

Tracking the exact order of every access is too costly. Systems approximate it using a **reference bit** that hardware sets on use. The **clock** algorithm walks pages in a circle: if the bit is 1, clear it and move on; if 0, evict. This is the **second chance** idea.

Pages that were modified are **dirty** and must be written out before reuse, so clean pages are cheaper to evict.

## Thrashing

If the pages a program actively needs, its **working set**, do not fit, ==it faults constantly and does little else==. Adding more processes makes it worse.

## Try it

Write a function that counts faults for a reference string under FIFO and LRU. Run `1 2 3 4 1 2 5 1 2 3 4 5` with 3 and then 4 frames under FIFO. You get 9 and then 10: ==Belady's anomaly==.

## Beyond operating systems

The same choice appears in database buffer pools, CDN caches and your Redis server. Knowing the access pattern matters more than the algorithm's name.
