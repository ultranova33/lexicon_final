---
{
 "title": "One index, several columns",
 "topic": "Composite and covering indexes",
 "slug": "composite-and-covering-indexes",
 "track": "dbms",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You index city and date. One query flies, another still crawls. Why?",
 "byte": "An index on (city, date) is sorted by city first, like surnames before first names.",
 "teaser": "Next stop: how the database decides to join two tables.",
 "explain": "why column order matters in a composite index",
 "sources": [
  {
   "title": "JREAM: composite indexes",
   "url": "https://jream.com/learn/databases/indexing/composite-indexes"
  },
  {
   "title": "VizLearn: composite and covering indexes",
   "url": "https://vizlearn.in/database/composite_and_covering_indexes.html"
  }
 ],
 "glossary": [
  {
   "term": "Composite index",
   "def": "An index over more than one column."
  },
  {
   "term": "Covering index",
   "def": "An index that holds everything a query needs."
  }
 ],
 "quiz": [
  {
   "q": "What makes an index covering for a query?",
   "options": [
    "It has the longest name",
    "It contains all the columns the query uses",
    "It is on the primary key only"
   ],
   "answer": 1,
   "why": "The database may then skip reading the table."
  },
  {
   "q": "What is the cost of adding many indexes?",
   "options": [
    "Faster writes",
    "No cost at all",
    "Slower writes and more storage"
   ],
   "answer": 2,
   "why": "Every insert and update must maintain them."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An index is on (last_name, first_name). Which query benefits least?",
    "options": [
     "Searching by first_name only",
     "Searching by last_name only",
     "Searching by both"
    ],
    "answer": 0,
    "why": "The index is ordered by last name first."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **composite index** covers several columns in a chosen order. Picture a phone directory sorted by surname, then first name. Finding all the Sharmas is easy. Finding everyone called Ravi means reading the whole book.

{{predict}}

## The leftmost prefix

```
CREATE INDEX ON orders (city, placed_on);
```

This helps with:

- `WHERE city = 'Pune'`
- `WHERE city = 'Pune' AND placed_on > '2026-01-01'`

It helps much less with `WHERE placed_on > '2026-01-01'` on its own. ==An index is most useful when your query constrains its leading columns==. Some databases can skip through in special cases, but do not count on it.

## Choosing the order

A useful rule: put columns tested with equality first, then the one used for a range or sorting. With `city = ?` and a date range, `(city, placed_on)` reads one neat slice. The reverse order would scan a wide band of dates and check the city for each.

## Covering indexes

Normally the index finds the rows and the database then fetches them from the table. If the index already holds every column the query needs, that second trip can be skipped.

```
CREATE INDEX ON orders (city, placed_on) INCLUDE (amount);
```

Here PostgreSQL can often answer a sum of amounts from the index alone, reported as an **index only scan**.

## The price

Every index takes space and must be updated on each write. Several overlapping indexes are usually waste. If you have `(city, placed_on)`, a separate index on `city` alone is often unnecessary.

## A worked case

An app lists a user's latest orders: filter by `user_id`, sort by date, show ten. An index on `(user_id, placed_on)` lets the database jump to that user and read ten entries already in order. Without it, the database may collect every matching row and sort them just to show ten.

## Prove it

Run `EXPLAIN ANALYZE` before and after. ==Measure with realistic data==, because on a tiny table the database may rightly ignore your index and read everything.
