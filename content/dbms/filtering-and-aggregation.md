---
{
 "title": "From rows to answers",
 "topic": "Filtering and aggregation",
 "slug": "filtering-and-aggregation",
 "track": "dbms",
 "order": 16,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A million orders. Your manager asks: which city bought the most last month?",
 "byte": "WHERE filters rows before grouping. HAVING filters the groups afterwards.",
 "teaser": "Next stop: SQL injection, when user input becomes part of the query.",
 "explain": "how WHERE, GROUP BY and HAVING work together",
 "sources": [
  {
   "title": "PostgreSQL docs: aggregate functions",
   "url": "https://www.postgresql.org/docs/current/tutorial-agg.html"
  }
 ],
 "glossary": [
  {
   "term": "Aggregate",
   "def": "A function that turns many rows into one value, such as SUM."
  },
  {
   "term": "Predicate",
   "def": "A condition that is true or false for a row."
  }
 ],
 "quiz": [
  {
   "q": "Which clause filters after grouping?",
   "options": [
    "WHERE",
    "FROM",
    "HAVING"
   ],
   "answer": 2,
   "why": "HAVING sees the aggregated values."
  },
  {
   "q": "What does COUNT(column) skip that COUNT(*) does not?",
   "options": [
    "Rows where the column is NULL",
    "Duplicate rows",
    "The first row"
   ],
   "answer": 0,
   "why": "COUNT(*) counts rows, COUNT(column) counts known values."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You write WHERE COUNT(*) > 5. What happens?",
    "options": [
     "It returns groups with more than five rows",
     "The database rejects it",
     "It returns every row"
    ],
    "answer": 1,
    "why": "Counts do not exist yet when WHERE runs. Use HAVING."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A table holds facts one row at a time. Most useful questions are about many rows at once: totals, averages, the biggest and the smallest.

{{predict}}

## Filter, group, summarise

```
SELECT city, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
WHERE placed_on >= DATE '2026-11-01'
GROUP BY city
HAVING SUM(amount) > 100000
ORDER BY total DESC
LIMIT 5;
```

Read it in the order the database logically applies it:

1. `FROM` picks the table.
2. `WHERE` throws away rows.
3. `GROUP BY` makes one pile per city.
4. `HAVING` throws away piles.
5. `SELECT` computes the columns.
6. `ORDER BY` and `LIMIT` tidy the result.

==WHERE filters rows, HAVING filters groups==. This order also explains why a name you invent in `SELECT` usually cannot be used in `WHERE`: it does not exist yet.

## The grouping rule

Every column you select must either be in `GROUP BY` or be wrapped in an aggregate. Otherwise the database cannot know which row's value to show for the whole pile.

## Watch out for NULL

`NULL` means unknown. `SUM` and `AVG` ignore it, and `COUNT(column)` does not count it. An average of ratings therefore ignores people who gave none, which may or may not be what you want. Compare with `IS NULL`, because `= NULL` is never true.

## Joins can inflate totals

Join orders to their items and then add up the order amount, and each order is counted once per item. ==Check how many rows a join produces before you trust a total==. Aggregating in a subquery first usually fixes it.

## Counting distinct things

`COUNT(*)` counts rows, while `COUNT(DISTINCT user_id)` counts different people. A shop with a thousand orders might have only two hundred buyers, and mixing those up changes the story you tell. When a number looks surprisingly large, ask what exactly is being counted.

## Practise

Take any table with dates and amounts and ask three questions of it. Writing the query forces you to say exactly what you mean by "top" or "last month".
