---
{
 "title": "Rank without losing rows",
 "topic": "Window functions",
 "slug": "window-functions",
 "track": "dbms",
 "order": 7,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Show every student with their rank in class. GROUP BY keeps hiding the students.",
 "byte": "A window function looks at neighbouring rows without squashing them into one.",
 "teaser": "Next stop: ACID properties.",
 "explain": "how OVER, PARTITION BY and ORDER BY work",
 "sources": [
  {
   "title": "PostgreSQL docs: Window functions tutorial",
   "url": "https://www.postgresql.org/docs/current/tutorial-window.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Partition",
   "def": "A group of rows the function works within."
  }
 ],
 "quiz": [
  {
   "q": "Compared with GROUP BY, a window function",
   "options": [
    "Needs no SELECT",
    "Keeps every row",
    "Deletes rows"
   ],
   "answer": 1,
   "why": "The result is added as a column."
  },
  {
   "q": "PARTITION BY section means",
   "options": [
    "Delete sections",
    "Calculate separately for each section",
    "Sort the whole database"
   ],
   "answer": 1,
   "why": "Each partition restarts the calculation."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two students tie for first. What rank does the next one get with RANK()?",
    "options": [
     "2",
     "1",
     "3"
    ],
    "answer": 2,
    "why": "RANK leaves a gap. DENSE_RANK would give 2."
   }
  }
 ],
 "checked": false
}
---

`GROUP BY` collapses rows into one per group. Often you want the detail **and** the summary side by side.

## Think of a race

Each runner keeps their own line on the results sheet, with a position written next to it. Positions are worked out within each age category. Nobody is merged into anybody.

## The shape

```
function() OVER (PARTITION BY ... ORDER BY ...)
```

- `OVER` makes it a window function.
- `PARTITION BY` splits rows into groups.
- `ORDER BY` sets the order inside each group.

```
SELECT name, section, score,
  RANK() OVER (PARTITION BY section
               ORDER BY score DESC) AS rnk
FROM marks;
```

## Useful functions

- `ROW_NUMBER()`: 1, 2, 3, with no ties.
- `RANK()`: ties share a number, then a gap.
- `DENSE_RANK()`: ties share, no gap.
- `LAG()` and `LEAD()`: the previous or next row's value.
- `SUM()` or `AVG()` with `OVER`: running totals and averages.

{{predict}}

## Running total

```
SELECT day, amount,
  SUM(amount) OVER (ORDER BY day) AS total_so_far
FROM sales;
```

If two rows share a day, the default frame includes both at once, so ==state the frame or add a tie breaker== when that matters.

## Top one per group

You cannot filter on a window result in `WHERE`, because it is computed later. Wrap it:

```
WITH r AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY section ORDER BY score DESC) AS n
  FROM marks)
SELECT * FROM r WHERE n = 1;
```

## Try it

Load a few rows into PostgreSQL or SQLite and compare all three ranking functions on tied scores.

## A mistake to avoid

The `ORDER BY` inside `OVER` only controls the calculation. It does not promise the order of your final output, so add a separate `ORDER BY` at the end of the query if you want sorted results.

Also check what happens with ties before using `ROW_NUMBER()` to pick a winner. Two students with the same score will be numbered 1 and 2 in no guaranteed order, so one of them is dropped at random from a "topper" list. Use `RANK()` if both should appear, or add a second sort column that decides fairly.

## Comparing with the row before

```
SELECT month, sales,
  sales - LAG(sales) OVER (ORDER BY month) AS change
FROM monthly;
```

The first month has no earlier row, so its change is null.

## Where it shines

Latest order per customer, change since last month, top three products per category. ==These are classic interview questions==, and window functions answer them far more cleanly than joining a table to itself.
