---
{
 "title": "Putting tables back together",
 "topic": "Joins: inner, outer, cross, self",
 "slug": "joins-inner-outer-cross-self",
 "track": "dbms",
 "order": 5,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You joined two tables and 100 rows became 10,000. What happened?",
 "byte": "A LEFT JOIN with a filter in the wrong place quietly turns into an INNER JOIN.",
 "teaser": "Next stop: subqueries and CTEs.",
 "explain": "what each join returns",
 "sources": [
  {
   "title": "PostgreSQL docs: Joins between tables",
   "url": "https://www.postgresql.org/docs/current/tutorial-join.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Join condition",
   "def": "The rule that says which rows from two tables belong together."
  }
 ],
 "quiz": [
  {
   "q": "You want all students, including those with no loans. Use",
   "options": [
    "INNER JOIN",
    "CROSS JOIN",
    "LEFT JOIN from students"
   ],
   "answer": 2,
   "why": "Unmatched students stay, with nulls."
  },
  {
   "q": "An employee and their manager are in one table. You need",
   "options": [
    "A DROP",
    "A self join",
    "A GRANT"
   ],
   "answer": 1,
   "why": "Join the table to itself under two names."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Table A has 100 rows and B has 100 rows. How many rows does a CROSS JOIN give?",
    "options": [
     "10,000",
     "200",
     "100"
    ],
    "answer": 0,
    "why": "Every row is paired with every row."
   }
  }
 ],
 "checked": false
}
---

Normalisation splits data apart. **Joins** bring it back for a question.

## Think of two guest lists

One list has names and phone numbers, another has names and meal choices. Do you want only people on both, or everyone with blanks where unknown? That choice is the join type.

## The types

- **INNER JOIN:** only rows that match on both sides.
- **LEFT JOIN:** every row from the left, with nulls where the right has no match.
- **RIGHT JOIN:** the mirror of left.
- **FULL OUTER JOIN:** everything from both, matched where possible.
- **CROSS JOIN:** every combination.
- **Self join:** a table joined to itself.

```
SELECT s.name, l.book
FROM student s
LEFT JOIN loan l ON l.student_id = s.id;
```

{{predict}}

## The filter trap

With a left join, a condition in `WHERE` runs after the join. `WHERE l.returned = false` removes students whose loan columns are null. To keep them, ==put the condition in the `ON` clause==.

## Finding what is missing

```
SELECT s.name FROM student s
LEFT JOIN loan l ON l.student_id = s.id
WHERE l.id IS NULL;
```

This lists students who never borrowed anything.

## Self join

```
SELECT e.name, m.name AS manager
FROM staff e LEFT JOIN staff m ON e.manager_id = m.id;
```

## Try it

Make two tiny tables with a few unmatched rows on each side and run every join type. Predict the row count first. MySQL does not support `FULL OUTER JOIN`, so try that one in PostgreSQL.

## A worked count

Three students and two loans, both by Asha. An inner join returns two rows, both Asha. A left join from students returns four: Asha twice, and the other two once each with empty loan columns.

## When results look wrong

An unexpected explosion of rows usually means ==a missing or partial join condition==, or a one to many join that repeats rows before you sum them. Count rows after each join to find the step that multiplies. For speed, index the columns used to match, and remember the database may use nested loops, hash joins or merge joins underneath. You write what to combine, and the planner picks how.
