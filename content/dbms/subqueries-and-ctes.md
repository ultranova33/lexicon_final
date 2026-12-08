---
{
 "title": "Queries inside queries",
 "topic": "Subqueries and CTEs",
 "slug": "subqueries-and-ctes",
 "track": "dbms",
 "order": 6,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Who scored above the class average? You need two questions in one.",
 "byte": "A CTE lets you name a step, so a long query reads like a short story.",
 "teaser": "Next stop: window functions.",
 "explain": "when to use a subquery and when a CTE",
 "sources": [
  {
   "title": "PostgreSQL docs: WITH queries",
   "url": "https://www.postgresql.org/docs/current/queries-with.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Correlated subquery",
   "def": "An inner query that refers to the row of the outer query."
  }
 ],
 "quiz": [
  {
   "q": "A CTE starts with the keyword",
   "options": [
    "WITH",
    "GRANT",
    "DROP"
   ],
   "answer": 0,
   "why": "It names a temporary result."
  },
  {
   "q": "A recursive CTE is useful for",
   "options": [
    "Walking a hierarchy",
    "Creating users",
    "Encrypting data"
   ],
   "answer": 0,
   "why": "Such as managers and their reports."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "NOT IN is used with a list that contains a NULL. What often happens?",
    "options": [
     "An index is created",
     "No rows at all",
     "Normal results"
    ],
    "answer": 1,
    "why": "Comparison with NULL is unknown, so nothing passes."
   }
  }
 ],
 "checked": false
}
---

Some questions need an answer before you can ask the next one.

## Think of showing your working

First find the average. Then list who is above it. You can nest the first step inside the second, or write it on its own line with a name.

## Subquery

```
SELECT name FROM marks
WHERE score > (SELECT AVG(score) FROM marks);
```

A subquery can return one value, a list used with `IN`, or a whole table used in `FROM`. `EXISTS` checks only whether any row matches.

## Correlated subquery

```
SELECT name FROM marks m
WHERE score > (SELECT AVG(score) FROM marks
               WHERE section = m.section);
```

The inner query ==depends on the current outer row==.

## CTE

```
WITH avg_by_section AS (
  SELECT section, AVG(score) AS a
  FROM marks GROUP BY section
)
SELECT m.name
FROM marks m JOIN avg_by_section s USING (section)
WHERE m.score > s.a;
```

==A CTE names a step and lives only for that one query.==

{{predict}}

For that reason, prefer `NOT EXISTS` over `NOT IN` when nulls are possible.

## Recursion

`WITH RECURSIVE` can follow chains: a folder and all folders inside it, or a manager and everyone below. It has a starting query and a repeating part, joined by `UNION ALL`. Make sure it can stop.

## Try it

Write the "above section average" question both ways. Run `EXPLAIN ANALYZE` on each in PostgreSQL and compare the plans. Do not assume which is faster.

## A mistake to avoid

A subquery used as a single value must return exactly one row. If `section` has two toppers and you compare with `=`, the query fails with an error about more than one row. Use `IN` when several values are possible, or make the inner query return one value with `MAX` or `LIMIT 1`, and say how ties should be handled.

Also remember that an aggregate such as `AVG` ignores nulls. If absent students have no score, they do not pull the average down, which may or may not be what you meant.

## Style that pays off

==Write for the next reader.== Three small named steps are easier to check than one deeply nested block, and you can run each CTE's query on its own while debugging. Performance depends on the database and version, so measure instead of following rules of thumb about which form is quicker.
