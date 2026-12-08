---
{
 "title": "Design a job scheduler",
 "topic": "Design a distributed job scheduler",
 "slug": "design-a-distributed-job-scheduler",
 "track": "hld",
 "order": 20,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "A reminder must go out at 8 pm. The server restarts at 7.59.",
 "byte": "Running a job exactly once is a promise nobody can fully keep.",
 "teaser": "Next stop: design an LLM chat service.",
 "explain": "how workers claim jobs without running them twice",
 "sources": [
  {
   "title": "PostgreSQL docs: SELECT locking clause",
   "url": "https://www.postgresql.org/docs/current/sql-select.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Lease",
   "def": "A claim on a job that expires unless renewed."
  }
 ],
 "quiz": [
  {
   "q": "SKIP LOCKED lets workers",
   "options": [
    "Ignore all errors",
    "Take different rows without waiting on each other",
    "Delete tables"
   ],
   "answer": 1,
   "why": "Rows locked by others are passed over."
  },
  {
   "q": "Because a job may run twice, jobs should be",
   "options": [
    "Secret",
    "Idempotent",
    "Very long"
   ],
   "answer": 1,
   "why": "Repeating must not cause damage."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A worker claims a job and then dies. How does the job get done?",
    "options": [
     "The database restarts",
     "It never does",
     "Its lease expires and another worker takes it"
    ],
    "answer": 2,
    "why": "An expiring claim returns the job to the pool."
   }
  }
 ],
 "checked": false
}
---

## Requirements

Run tasks once at a time or on a repeating schedule. Survive crashes. Do not run a task twice at the same time. Retry failures. Show what happened.

## The data

```
jobs(id, run_at, status, attempts,
     locked_until, payload)
```

Index `run_at` and `status`. The database is the source of truth, so restarts lose nothing.

## Claiming work

Many workers ask for due jobs together. In PostgreSQL:

```
SELECT id FROM jobs
WHERE status = 'PENDING' AND run_at <= now()
ORDER BY run_at
LIMIT 10
FOR UPDATE SKIP LOCKED;
```

In the same transaction, mark them running and set a lease.

{{predict}}

## Failure

If a worker finishes, mark the job done. If it fails, increase attempts and set a later `run_at` with backoff. After a limit, park it for a human. A long job renews its lease as it goes.

## Scaling

For very high volume, split jobs into partitions, or have a small dispatcher move due jobs into a queue that workers consume.

## Try it

Create the table, insert 100 due jobs and run three worker scripts at once. Log which worker ran each ID and check for repeats. Kill one worker and watch its jobs return after the lease.

## Where candidates slip

A timer held in application memory looks simple, until a restart forgets it. Two copies of the app then bring the opposite problem: both fire the same timer and the user gets two reminders. Keeping jobs as rows and claiming them solves both. Another slip is holding the database lock while the job runs. Claim, commit, and only then do the work.

## What strong answers add

A worker can finish and crash before saying so, so the honest guarantee is at least once, with idempotent jobs. For repeating jobs, decide what to do after an outage: run every missed time, or just once. Store times in UTC and convert for display, since time zones and daylight saving cause surprising bugs. Watch the delay between planned and actual start, because it is the first sign you need more workers.
