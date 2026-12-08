---
{
 "title": "Draw the data before the tables",
 "topic": "ER diagrams and the relational model",
 "slug": "er-diagrams-and-the-relational-model",
 "track": "dbms",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "You made one giant table for your college app. Why is every update a nightmare?",
 "byte": "A many to many relationship cannot live in two tables. It needs a third one.",
 "teaser": "Next stop: primary, foreign and candidate keys.",
 "explain": "how an ER diagram becomes tables",
 "sources": [
  {
   "title": "PostgreSQL docs: Table basics",
   "url": "https://www.postgresql.org/docs/current/ddl-basics.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Entity",
   "def": "A thing you store data about, such as a student or a course."
  }
 ],
 "quiz": [
  {
   "q": "In the relational model, a relation is essentially",
   "options": [
    "A cable",
    "A table",
    "A function"
   ],
   "answer": 1,
   "why": "Rows are tuples and columns are attributes."
  },
  {
   "q": "In a one to many relationship, the foreign key goes on",
   "options": [
    "Neither side",
    "The many side",
    "The one side"
   ],
   "answer": 1,
   "why": "Each book row points to its one author."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Students take many courses, and each course has many students. What do you need?",
    "options": [
     "No tables",
     "Two columns in one row",
     "A third table linking them"
    ],
    "answer": 2,
    "why": "A junction table holds one row per enrolment."
   }
  }
 ],
 "checked": false
}
---

Before writing `CREATE TABLE`, decide what things exist and how they connect. That is **entity relationship** modelling.

## Think of a college register

There are students, courses and teachers. A student **enrols in** courses. A teacher **teaches** them. Nouns tend to become entities, verbs become relationships. Real language is messier, so treat this as a first guess.

## The parts of a diagram

- **Entity:** Student, Course.
- **Attribute:** name, roll number, credits.
- **Relationship:** enrols in.
- **Cardinality:** one to one, one to many, or many to many.

## Turning it into tables

1. Each entity becomes a table.
2. Each attribute becomes a column.
3. One to many: put a foreign key on the many side.
4. Many to many: ==create a junction table== with a key to each side.

{{predict}}

```
CREATE TABLE enrolment (
  student_id int REFERENCES student(id),
  course_id  int REFERENCES course(id),
  grade      text,
  PRIMARY KEY (student_id, course_id)
);
```

Notice where `grade` sits. It belongs to neither the student nor the course alone, but to ==the relationship between them==.

## The relational model

Data lives in tables of rows and columns. Rows are found by their values, not by their position, and tables are connected through matching keys. You describe what you want in SQL and the database decides how to fetch it.

## Try it

Draw a library system on paper: members, books, copies and loans. Ask why "book" and "copy" are different entities. Then build it with a free tool such as dbdiagram.io, or write the SQL and run it in SQLite or PostgreSQL.

## Why it matters

==A schema is expensive to change once real data is in it.== Spend an hour here and test your design with questions: who has this book now? Which books has this member ever borrowed? If a question cannot be answered, an entity or a relationship is missing. In design interviews, listing entities first gives the rest of your answer a solid base.
