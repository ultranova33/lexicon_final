---
{
 "title": "Readers and writers, together",
 "topic": "Locks and MVCC",
 "slug": "locks-and-mvcc",
 "track": "dbms",
 "order": 10,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Two people click the last seat at once. What makes one of them wait?",
 "byte": "In PostgreSQL, an update does not overwrite the old row. It writes a new version.",
 "teaser": "Next stop: B-tree and hash indexes.",
 "explain": "how locks and row versions handle concurrency",
 "sources": [
  {
   "title": "PostgreSQL docs: MVCC introduction",
   "url": "https://www.postgresql.org/docs/current/mvcc-intro.html"
  },
  {
   "title": "PostgreSQL docs: Explicit locking",
   "url": "https://www.postgresql.org/docs/current/explicit-locking.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Snapshot",
   "def": "The set of row versions a query is allowed to see."
  }
 ],
 "quiz": [
  {
   "q": "Two transactions each hold a lock the other needs. This is",
   "options": [
    "A join",
    "A deadlock",
    "An index"
   ],
   "answer": 1,
   "why": "The database aborts one of them."
  },
  {
   "q": "SELECT ... FOR UPDATE",
   "options": [
    "Locks the selected rows against other writers",
    "Deletes them",
    "Creates an index"
   ],
   "answer": 0,
   "why": "Others must wait to change them."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "In PostgreSQL, one session is updating a row but has not committed. Another runs a plain SELECT on it. What happens?",
    "options": [
     "It reads the half done change",
     "It waits forever",
     "It reads the old committed version"
    ],
    "answer": 2,
    "why": "MVCC lets readers carry on."
   }
  }
 ],
 "checked": false
}
---

Many users change data at once. The database needs to keep that safe without making everyone queue.

## Think of a shared notice

With a **lock**, only one person may hold the pen. With **versions**, readers keep looking at the old copy while a new one is being written, and switch when it is ready.

## Locks

A **shared** lock lets many readers in. An **exclusive** lock allows one writer. Locks can cover a row or a whole table, and are held until the transaction ends.

## MVCC

**Multi-Version Concurrency Control** keeps older row versions. Each query sees a snapshot. So ==readers do not block writers, and writers do not block readers==. Two writers to the same row still have to take turns.

{{predict}}

## Booking the last seat

```
BEGIN;
SELECT status FROM seat WHERE id = 12 FOR UPDATE;
-- if it is free:
UPDATE seat SET status = 'BOOKED' WHERE id = 12;
COMMIT;
```

The second person's `SELECT ... FOR UPDATE` waits, then sees the seat is taken. This is **pessimistic** locking.

**Optimistic** locking skips the wait: keep a version number and update only if it has not changed. If zero rows change, retry or report a conflict.

## The cost of versions

Old versions pile up. PostgreSQL cleans them with **VACUUM**, which normally runs automatically. A transaction left open for hours stops that cleanup and tables grow.

## Try it

Run the seat example in two `psql` windows and watch the second one hang until you commit the first. Then create a deadlock by locking two rows in opposite order and read the error.

## A quick check

When something seems stuck, look at `pg_stat_activity` for sessions waiting on a lock and for transactions that have been open a long time. The blocker is often a forgotten console window.

## Avoiding trouble

==Lock rows in the same order everywhere==, keep transactions short, and never hold a lock while waiting for a person. Use optimistic locking when conflicts are rare, and explicit row locks when many people compete for the same few rows.
