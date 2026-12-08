---
{
 "title": "Store each fact once",
 "topic": "Normalisation up to BCNF",
 "slug": "normalisation-up-to-bcnf",
 "track": "dbms",
 "order": 3,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A teacher changes their phone number. Why must you update 300 rows?",
 "byte": "Most normalisation rules are one idea: do not write the same fact twice.",
 "teaser": "Next stop: DDL, DML, DCL and TCL.",
 "explain": "how normal forms remove update problems",
 "sources": [
  {
   "title": "Wikipedia: Database normalization",
   "url": "https://en.wikipedia.org/wiki/Database_normalization"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Functional dependency",
   "def": "Knowing one value fixes another, written A to B."
  }
 ],
 "quiz": [
  {
   "q": "First normal form requires",
   "options": [
    "At most two columns",
    "One value per cell",
    "No keys"
   ],
   "answer": 1,
   "why": "No lists packed into one field."
  },
  {
   "q": "BCNF requires that for every non trivial dependency, the left side is",
   "options": [
    "A number",
    "A foreign table",
    "A super key"
   ],
   "answer": 2,
   "why": "Only keys may determine other columns."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A table stores student, course and the course's teacher name in every row. A course loses its last student and the row is deleted. What is lost?",
    "options": [
     "Nothing",
     "Who teaches that course",
     "The student's age only"
    ],
    "answer": 1,
    "why": "This is a deletion anomaly."
   }
  }
 ],
 "checked": false
}
---

Repeated data drifts apart. **Normalisation** is a step by step way to remove the repetition.

## Think of a class group chat

If the exam date is typed into fifty separate messages and it changes, some will stay wrong. Pin it once and refer to it. Tables work the same way.

## The problems

A table holding student, course, teacher and teacher's phone has three **anomalies**: you cannot add a course with no students, updating a phone means many edits, and deleting the last student loses the course.

## The forms

1. **1NF:** each cell holds one value, with no repeating groups.
2. **2NF:** 1NF, and no non key column depends on only part of a composite key.
3. **3NF:** 2NF, and non key columns do not depend on other non key columns.
4. **BCNF:** for every non trivial dependency X to Y, ==X must be a super key==.

A common memory aid for 3NF: every non key fact is about the key, the whole key and nothing but the key.

{{predict}}

## A worked split

`enrolment(student, course, teacher, phone)` where course decides teacher, and teacher decides phone, becomes:

```
enrolment(student, course)
course(course, teacher)
teacher(teacher, phone)
```

Now the phone number lives in ==exactly one row==.

3NF and BCNF differ only in rare cases, mostly where a table has overlapping candidate keys. BCNF is stricter.

## Try it

Take a spreadsheet you actually use, such as a club's member list with event details. Write down which column decides which. Split it until each arrow starts at a key.

## When to stop, or step back

Normalise first. Later, if a measured query is too slow because it joins many tables, you may copy a value on purpose. This is **denormalisation**. ==Do it knowingly==, and decide how the copy stays correct. A price stored on an order is not a mistake: it records what was charged at that time, which is a different fact from the product's current price.
