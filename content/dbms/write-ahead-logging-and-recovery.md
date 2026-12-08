---
{
 "title": "Write it down before you do it",
 "topic": "Write-ahead logging and recovery",
 "slug": "write-ahead-logging-and-recovery",
 "track": "dbms",
 "order": 20,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "The power fails halfway through saving your payment. What is left on disk?",
 "byte": "The log reaches disk before the data pages do. That order is the whole trick.",
 "teaser": "Next stop: LSM trees, a design built for heavy writing.",
 "explain": "how a write-ahead log makes commits survive crashes",
 "sources": [
  {
   "title": "How databases use a write-ahead log",
   "url": "https://notnullpratik.dev/blog/wal-databases"
  }
 ],
 "glossary": [
  {
   "term": "WAL",
   "def": "A sequential record of changes written before the data itself."
  },
  {
   "term": "Checkpoint",
   "def": "A point up to which data pages are known to be saved."
  }
 ],
 "quiz": [
  {
   "q": "Why is appending to a log faster than updating pages all over the disk?",
   "options": [
    "It is one sequential write",
    "Logs are never saved",
    "It skips the disk entirely"
   ],
   "answer": 0,
   "why": "Sequential writing is much cheaper than scattered writing."
  },
  {
   "q": "What does a checkpoint shorten?",
   "options": [
    "SQL statements",
    "Recovery time after a crash",
    "Password length"
   ],
   "answer": 1,
   "why": "Only changes after it need replaying."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A transaction is committed and the machine crashes before the table pages are written. Is the change lost?",
    "options": [
     "Yes, always",
     "Only half of it survives",
     "No, it is replayed from the log"
    ],
    "answer": 2,
    "why": "The log was flushed at commit."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A database promises that once it says "committed", your change is safe. Updating the actual table files immediately would be slow and risky, because a crash midway could leave them half written.

{{predict}}

## Log first

With **write-ahead logging (WAL)**, the database:

1. Records the change in an append only log.
2. Forces that log to disk.
3. Reports the commit.
4. Writes the table and index pages later, at leisure.

==The log must reach disk before the data pages it describes==. Appending is quick because it writes in one place, and several transactions can share one flush.

## After a crash

On restart the database reads the log from the last **checkpoint**. It reapplies changes that were recorded but not yet in the data files. Changes from transactions that never committed are ignored or undone, depending on the design. That gives you atomicity and durability from the ACID promises.

## Checkpoints

Without them the log would grow forever and recovery would take ages. A checkpoint flushes changed pages and notes the position. Older log segments can then be recycled, unless a replica or backup still needs them.

## More than safety

The same log feeds other features:

- **Replicas** replay it to stay in step with the main server.
- **Point in time recovery** restores a backup, then replays the log to just before a mistake.
- **Change data capture** tools read it to stream updates to other systems.

## The settings that matter

Turning off synchronous flushing makes writes faster, and a crash can then lose recently confirmed transactions. ==Know exactly what you give up before trading durability for speed==.

A common surprise: a forgotten replica can force the server to keep log files until the disk fills.
