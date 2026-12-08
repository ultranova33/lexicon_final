---
{
 "title": "Ask the database what it is doing",
 "topic": "Reading a query plan",
 "slug": "reading-a-query-plan",
 "track": "dbms",
 "order": 12,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The query is slow and you keep guessing. What if the database just told you?",
 "byte": "A sequential scan is not always bad. On a small table it can be the best choice.",
 "teaser": "Next stop: replication and sharding.",
 "explain": "how to read scans, costs and row estimates",
 "sources": [
  {
   "title": "PostgreSQL docs: Using EXPLAIN",
   "url": "https://www.postgresql.org/docs/current/using-explain.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Planner",
   "def": "The part of the database that chooses how to run a query."
  }
 ],
 "quiz": [
  {
   "q": "EXPLAIN ANALYZE differs from EXPLAIN because it",
   "options": [
    "Only checks spelling",
    "Actually runs the query",
    "Deletes the table"
   ],
   "answer": 1,
   "why": "So you get real times and row counts."
  },
  {
   "q": "A plan is read mainly from",
   "options": [
    "Alphabetically",
    "Right to left on one line",
    "The innermost steps outward"
   ],
   "answer": 2,
   "why": "Child nodes feed their parents."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The plan estimates 10 rows but actually gets 500,000. What is a likely cause?",
    "options": [
     "A broken screen",
     "Outdated table statistics",
     "Too many comments in the query"
    ],
    "answer": 1,
    "why": "The planner decides using statistics."
   }
  }
 ],
 "checked": false
}
---

SQL says what you want. The **planner** decides how. A query plan shows that decision.

## Think of a map app

It shows the route it chose and the expected time. If you know the road is jammed, you learn the app had old information. Planners work the same way.

## Getting a plan

```
EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 42;
```

`EXPLAIN` shows the plan. `ANALYZE` ==runs the query for real== and adds actual timings, so wrap data changing statements in a transaction and roll back.

## The common steps

- **Seq Scan:** read the whole table.
- **Index Scan:** use an index, then fetch rows.
- **Index Only Scan:** the index has what is needed, mostly avoiding the table.
- **Bitmap Heap Scan:** gather matching locations first, then read pages in order.
- **Nested Loop, Hash Join, Merge Join:** ways to join.
- **Sort:** order rows, sometimes spilling to disk.

## What to look at

1. Which node takes the most time.
2. **Estimated rows against actual rows.** A huge gap means the planner is guessing badly. Running `ANALYZE tablename;` refreshes statistics.
3. "Rows Removed by Filter" in large numbers suggests a missing or unsuitable index.
4. `loops`: time shown is per loop, so ==multiply==.

{{predict}}

The `cost` numbers are the planner's own units, not milliseconds.

## Try it

Insert a hundred thousand rows with `generate_series`, run the query, add an index on `customer_id` and run it again. Then wrap the column in a function in your `WHERE` clause and see whether the index is still used.

## A calm method

==Change one thing, then measure again.== Common wins are an index that matches the filter and sort, selecting fewer columns and rows, and removing a function around an indexed column. Test with realistic data volumes, because a plan on ten rows tells you nothing about ten million.
