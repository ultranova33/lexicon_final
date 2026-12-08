---
{
 "title": "How a row proves who it is",
 "topic": "Primary, foreign and candidate keys",
 "slug": "primary-foreign-and-candidate-keys",
 "track": "dbms",
 "order": 2,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Two students named Priya S. Which one did you just delete?",
 "byte": "A table can have several columns that could identify a row. Only one gets the crown.",
 "teaser": "Next stop: normalisation.",
 "explain": "the difference between candidate, primary and foreign keys",
 "sources": [
  {
   "title": "PostgreSQL docs: Constraints",
   "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Constraint",
   "def": "A rule the database enforces on your data."
  }
 ],
 "quiz": [
  {
   "q": "A primary key must be",
   "options": [
    "Always a number",
    "Shared by many rows",
    "Unique and not null"
   ],
   "answer": 2,
   "why": "It identifies exactly one row."
  },
  {
   "q": "A candidate key is",
   "options": [
    "A password",
    "A minimal set of columns that could identify a row",
    "Any column with text"
   ],
   "answer": 1,
   "why": "One candidate is chosen as primary."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You insert an order for customer_id 999, but no such customer exists. A foreign key is defined. Result?",
    "options": [
     "The insert is rejected",
     "A customer is created",
     "The row is saved"
    ],
    "answer": 0,
    "why": "The reference must point to a real row."
   }
  }
 ],
 "checked": false
}
---

A database must tell rows apart, or updates and deletes become guesswork. Keys do that.

## Think of identity cards

A student has a roll number, a college email and a government ID. Any of them picks out one person. The college chooses roll number for its records. Names will not do, because they repeat.

## The key family

- **Super key:** any set of columns that is unique, possibly with extras.
- **Candidate key:** a super key with ==nothing extra==. Remove any column and it stops being unique.
- **Primary key:** the candidate you choose. Unique and never null.
- **Alternate key:** the candidates not chosen. Protect them with `UNIQUE`.
- **Composite key:** a key made of more than one column.
- **Foreign key:** a column that refers to a key in another table.

```
CREATE TABLE student (
  id      serial PRIMARY KEY,
  roll_no text UNIQUE NOT NULL,
  email   text UNIQUE
);
CREATE TABLE loan (
  id         serial PRIMARY KEY,
  student_id int NOT NULL REFERENCES student(id)
);
```

{{predict}}

## What happens on delete

A foreign key can block deleting a student who still has loans, delete the loans too (`ON DELETE CASCADE`), or set the reference to null. Choose on purpose, because ==a cascade can remove far more than you expect==.

## Natural or surrogate

A **natural** key comes from the real world, such as an email. A **surrogate** key is made up, such as a counter or UUID. Real world values change, so many teams use a surrogate primary key and keep a unique constraint on the natural one.

## Try it

Create the two tables above and try to insert a loan for a student who does not exist. Read the error. Then insert the same roll number twice.

## In practice

==Let the database enforce the rules.== A check in your application can be skipped by a bug, a script or two requests arriving together. A constraint cannot. Also note that PostgreSQL does not automatically index the foreign key column, so add an index if you often search or delete by it.
