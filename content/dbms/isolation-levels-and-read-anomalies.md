---
{
 "title": "What other transactions can see",
 "topic": "Isolation levels and read anomalies",
 "slug": "isolation-levels-and-read-anomalies",
 "track": "dbms",
 "order": 9,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "You check the stock twice in one transaction and get two answers. Is that allowed?",
 "byte": "PostgreSQL never lets you read uncommitted data, even if you ask it to.",
 "teaser": "Next stop: locks and MVCC.",
 "explain": "which anomalies each isolation level allows",
 "sources": [
  {
   "title": "PostgreSQL docs: Transaction isolation",
   "url": "https://www.postgresql.org/docs/current/transaction-iso.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Anomaly",
   "def": "A surprising result caused by transactions running at the same time."
  }
 ],
 "quiz": [
  {
   "q": "A dirty read means reading",
   "options": [
    "Data not yet committed",
    "Old backups",
    "A deleted table"
   ],
   "answer": 0,
   "why": "It might be rolled back."
  },
  {
   "q": "The strictest standard level is",
   "options": [
    "Serializable",
    "Read uncommitted",
    "Read committed"
   ],
   "answer": 0,
   "why": "The outcome must match some one at a time order."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Transaction A reads a row. B updates it and commits. A reads it again and sees the new value. This is",
    "options": [
     "A phantom read",
     "A dirty read",
     "A non repeatable read"
    ],
    "answer": 2,
    "why": "The same row gave two values within one transaction."
   }
  }
 ],
 "checked": false
}
---

Isolation could mean "run one transaction at a time", but that is slow. So databases offer levels that trade strictness for speed.

## Think of editing a shared sheet

Do you see others' typing live, only their saved changes, or a frozen copy from when you opened it? Each choice has its own surprises.

## The anomalies

- **Dirty read:** you see another transaction's uncommitted change.
- **Non repeatable read:** a row you read changes when you read it again.
- **Phantom read:** running a query again returns new or missing rows.
- **Serialization anomaly:** the combined result could not happen in any one at a time order.

## The standard levels

1. **Read uncommitted:** may allow dirty reads.
2. **Read committed:** only committed data. Default in PostgreSQL.
3. **Repeatable read:** rows you read stay the same. The standard still permits phantoms.
4. **Serializable:** ==behaves as if transactions ran one after another==.

{{predict}}

Real databases differ from the standard. PostgreSQL's repeatable read works from a snapshot and does not show phantoms. MySQL's InnoDB uses repeatable read by default. ==Read your database's documentation, not only the textbook table.==

## Write skew

Two doctors are on call. Each checks that another is on duty, then goes off duty. Both succeed and nobody is left. Snapshots alone do not stop this. Serializable does, or an explicit lock.

## Try it

Open two `psql` sessions. In each, run `BEGIN ISOLATION LEVEL REPEATABLE READ;`, update from one, commit, and read from the other. Repeat with read committed and compare.

## Choosing in practice

Most applications run at the default and protect the few critical spots with conditional updates, unique constraints or `SELECT ... FOR UPDATE`. If you use serializable, ==your code must retry== when the database aborts a transaction with a serialization error. That retry loop is part of the design, not an optional extra.
