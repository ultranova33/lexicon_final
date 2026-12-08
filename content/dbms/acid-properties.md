---
{
 "title": "All or nothing",
 "topic": "ACID properties",
 "slug": "acid-properties",
 "track": "dbms",
 "order": 8,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Money left your account and never reached your friend. How do databases prevent that?",
 "byte": "When a database says \"committed\", the change is meant to survive a power cut.",
 "teaser": "Next stop: isolation levels.",
 "explain": "what atomicity, consistency, isolation and durability promise",
 "sources": [
  {
   "title": "PostgreSQL docs: Transactions",
   "url": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Write ahead log",
   "def": "A record of changes written before the data files are updated."
  }
 ],
 "quiz": [
  {
   "q": "Atomicity means",
   "options": [
    "All steps happen or none do",
    "Data is tiny",
    "Queries are fast"
   ],
   "answer": 0,
   "why": "The group is indivisible."
  },
  {
   "q": "Durability means committed data",
   "options": [
    "Is stored only in memory",
    "Is never read",
    "Survives crashes"
   ],
   "answer": 2,
   "why": "It is safely recorded before success is reported."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The server loses power after the debit but before the credit, inside one transaction. After restart?",
    "options": [
     "Both are applied",
     "Neither change is applied",
     "Only the debit remains"
    ],
    "answer": 1,
    "why": "An unfinished transaction is undone."
   }
  }
 ],
 "checked": false
}
---

A bank transfer is two updates: take money from one account, add it to another. Anything between them must not leave the books wrong.

## Think of a ticket exchange

You hand over cash only as you receive the ticket. If either side fails, both keep what they had.

```
BEGIN;
UPDATE account SET bal = bal - 500 WHERE id = 1;
UPDATE account SET bal = bal + 500 WHERE id = 2;
COMMIT;
```

## The four promises

- **Atomicity:** ==all of the transaction happens, or none of it==.
- **Consistency:** a transaction moves the database from one valid state to another, respecting its constraints.
- **Isolation:** concurrent transactions do not see each other's half finished work in ways your chosen level forbids.
- **Durability:** once committed, the change survives a crash.

{{predict}}

## How it is done

Many databases first write changes to a **write ahead log** and make sure it reaches storage before saying "committed". After a crash they replay or discard from the log. Locks and row versions provide isolation.

## What it does not do

The database only knows the rules you give it. A `CHECK (bal >= 0)` constraint stops a negative balance. Without it, "consistency" will happily accept one. ==Business rules need constraints or careful code.==

## Try it

In PostgreSQL, add that check, then try to transfer more than the balance inside a transaction. The update fails, and nothing is saved. Open a second session and confirm it never saw the half done state.

## In real systems

Keep transactions short, since long ones hold locks and old row versions. Do not wait for a user or call a slow external service while one is open. And ACID covers one database. Once your transfer spans two services, you need other tools, such as an outbox table and compensating actions, and the guarantees become weaker. Saying where the boundary of the transaction lies is a mark of good design.
