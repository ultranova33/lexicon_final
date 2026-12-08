---
{
 "title": "Moving the arm wisely",
 "topic": "Disk scheduling",
 "slug": "disk-scheduling",
 "track": "os",
 "order": 14,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Requests for blocks all over the disk arrive at once. In what order should you go?",
 "byte": "On a spinning disk, moving the head can cost far more than reading the data.",
 "teaser": "Next stop: caching, buffering and I/O.",
 "explain": "how FCFS, SSTF and SCAN order requests",
 "sources": [
  {
   "title": "Wikipedia: I/O scheduling",
   "url": "https://en.wikipedia.org/wiki/I/O_scheduling"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Seek time",
   "def": "The time to move the disk head to the right track."
  }
 ],
 "quiz": [
  {
   "q": "SCAN moves the head",
   "options": [
    "Only to track 0",
    "Randomly",
    "In one direction to the end, then back"
   ],
   "answer": 2,
   "why": "It behaves like a lift."
  },
  {
   "q": "On an SSD, seek time is",
   "options": [
    "The only cost",
    "Not a mechanical concern",
    "Much larger than on a disk"
   ],
   "answer": 1,
   "why": "There is no moving head."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The head is at 50. Pending: 10, 55, 90. Which does SSTF serve first?",
    "options": [
     "10",
     "90",
     "55"
    ],
    "answer": 2,
    "why": "It picks the closest request."
   }
  }
 ],
 "checked": false
}
---

A hard disk has a spinning platter and a moving head. The order of requests decides how much the head travels.

## Think of a delivery round

Visiting houses in the order the orders came in could send you back and forth across town. Sweeping street by street is far shorter.

## The algorithms

- **FCFS:** in arrival order. Fair, but lots of travel.
- **SSTF:** nearest first. Less movement, but far requests may **starve**.
- **SCAN:** sweep to one end, then reverse. The **elevator** algorithm.
- **C-SCAN:** serve in one direction only, then jump back. More even waiting.
- **LOOK** and **C-LOOK:** like SCAN, but turn around at the last request instead of the disk's edge.

{{predict}}

## A worked example

Head at 53, requests `98, 183, 37, 122, 14, 124, 65, 67`. FCFS moves the head 640 tracks. SSTF takes the order 65, 67, 37, 14, 98, 122, 124, 183 for a total of ==236 tracks==. Same work, far less travel.

## What changed with SSDs

Solid state drives have no head, so these algorithms matter much less there. SSDs care about other things, such as handling many requests in parallel and avoiding needless writes. Linux offers simple schedulers like `none` and `mq-deadline` for fast devices.

## Try it

Write a function that takes a start position and a request list and returns total movement for each method. Check your numbers against the example. On Linux, `cat /sys/block/sda/queue/scheduler` shows the scheduler in use, if your disk is named sda.

## Why still learn it

The idea outlives the hardware: ==grouping nearby work and avoiding back and forth saves time==. It is the same reason databases prefer sequential writes, and why an elevator design question looks so familiar after this. Also notice the recurring trade: the most efficient order is not always the fairest one.
