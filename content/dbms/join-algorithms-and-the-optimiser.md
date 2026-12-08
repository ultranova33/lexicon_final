---
{
 "title": "How two tables actually meet",
 "topic": "Join algorithms and the optimiser",
 "slug": "join-algorithms-and-the-optimiser",
 "track": "dbms",
 "order": 19,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "You wrote one JOIN. The database has at least three ways to carry it out.",
 "byte": "The planner guesses row counts, and a bad guess can pick a very slow plan.",
 "teaser": "Next stop: write-ahead logging, how data survives a crash.",
 "explain": "when nested loop, hash and merge joins are used",
 "sources": [
  {
   "title": "PostgreSQL docs: planner and joins",
   "url": "https://www.postgresql.org/docs/current/planner-optimizer.html"
  }
 ],
 "glossary": [
  {
   "term": "Query planner",
   "def": "The part that chooses how to run a query."
  },
  {
   "term": "Statistics",
   "def": "Stored estimates about table contents."
  }
 ],
 "quiz": [
  {
   "q": "A hash join first does what?",
   "options": [
    "Deletes duplicates from disk",
    "Sorts the index names",
    "Builds a hash table from one input"
   ],
   "answer": 2,
   "why": "It then probes that table with rows from the other input."
  },
  {
   "q": "Why might a good query suddenly become slow after a big data load?",
   "options": [
    "Statistics are out of date",
    "SQL syntax changed",
    "The keyboard is faulty"
   ],
   "answer": 0,
   "why": "The planner is estimating with old information."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "One side has 3 rows, the other has millions with an index on the join column. Which join suits?",
    "options": [
     "Reading both tables fully and sorting",
     "Nested loop with index lookups",
     "No join is possible"
    ],
    "answer": 1,
    "why": "Three quick lookups beat scanning millions."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

SQL says **what** you want. The **query planner** decides **how**. For joins it usually picks among three methods.

{{predict}}

## Nested loop

For each row on one side, look for matches on the other. Excellent when the first side is small and the second has an index. Terrible when both are large and there is no index.

## Hash join

Read the smaller input and build a hash table keyed on the join column. Then stream the larger input and look each row up. Good for large, unsorted inputs joined on equality. If the table does not fit in memory it spills to disk and slows.

## Merge join

Sort both inputs by the join key, then walk down them together, like merging two sorted lists. Attractive when the inputs are already sorted, for instance by an index.

==No join method is best, each wins in a different situation==.

## How the choice is made

The planner estimates how many rows each step will produce and gives every plan a cost. It relies on **statistics** collected from your tables. Run `ANALYZE` after loading lots of data if automatic collection has not caught up.

## Reading the evidence

```
EXPLAIN ANALYZE
SELECT * FROM orders o JOIN users u ON u.id = o.user_id
WHERE u.city = 'Pune';
```

Compare **estimated rows** with **actual rows**. ==A large gap between estimate and reality is the first clue to a bad plan==. Note that `ANALYZE` here really runs the query, so take care with statements that change data.

## A quick experiment

Join two tables, run the plan, then add an index on the join column and run it again. Seeing the planner change its mind teaches more than memorising rules. Do it with enough rows that the choice matters.

## What you can do

- Index foreign keys that you join on.
- Filter early and select only needed columns.
- Keep join columns the same data type.
- Avoid wrapping an indexed column in a function without a matching index.

Fix the query and statistics first. Forcing the planner's hand is a last resort.
