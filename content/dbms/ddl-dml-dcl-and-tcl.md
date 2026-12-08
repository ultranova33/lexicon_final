---
{
 "title": "Four families of SQL",
 "topic": "DDL, DML, DCL and TCL",
 "slug": "ddl-dml-dcl-and-tcl",
 "track": "dbms",
 "order": 4,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "You ran DELETE without WHERE. Can you still save the day?",
 "byte": "Wrapping a risky change in a transaction gives you an undo button.",
 "teaser": "Next stop: joins.",
 "explain": "which SQL commands define, change, permit and commit",
 "sources": [
  {
   "title": "PostgreSQL docs: SQL commands",
   "url": "https://www.postgresql.org/docs/current/sql-commands.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Transaction",
   "def": "A group of statements that succeed or fail together."
  }
 ],
 "quiz": [
  {
   "q": "CREATE and ALTER belong to",
   "options": [
    "TCL",
    "DML",
    "DDL"
   ],
   "answer": 2,
   "why": "They define structure."
  },
  {
   "q": "GRANT belongs to",
   "options": [
    "DML",
    "DDL",
    "DCL"
   ],
   "answer": 2,
   "why": "It controls permissions."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Inside a transaction you delete all rows, then run ROLLBACK. What remains?",
    "options": [
     "Half of them",
     "Nothing",
     "All the rows, as before"
    ],
    "answer": 2,
    "why": "The change was never committed."
   }
  }
 ],
 "checked": false
}
---

SQL is not only for reading. Its commands fall into groups by what they touch.

## Think of a library building

Putting up shelves, moving books around, deciding who gets a key, and confirming or cancelling today's changes are four different jobs.

## The families

- **DDL**, definition: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`. Changes the structure.
- **DML**, manipulation: `INSERT`, `UPDATE`, `DELETE`. Changes the rows. Many courses put `SELECT` here or in its own group, DQL.
- **DCL**, control: `GRANT`, `REVOKE`. Sets permissions.
- **TCL**, transaction control: `BEGIN` or `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT`.

## DELETE, TRUNCATE and DROP

A favourite question. `DELETE` removes chosen rows. `TRUNCATE` removes all rows quickly without going one by one. `DROP` ==removes the table itself==, structure and all.

## A safety habit

```
BEGIN;
UPDATE accounts SET fee = 0 WHERE batch = 2023;
-- check the row count here
ROLLBACK;  -- or COMMIT when it looks right
```

{{predict}}

Whether DDL can be rolled back depends on the database. PostgreSQL can roll back most DDL inside a transaction. MySQL commits automatically around many DDL statements. ==Check before you rely on it.==

## Permissions

```
GRANT SELECT ON results TO reporting_user;
```

Give each user or service only what it needs. Your web app rarely needs the right to drop tables.

## Try it

In a practice PostgreSQL or SQLite database, create a table, insert rows, then run the transaction pattern above. Use `SAVEPOINT` to undo only part of your work.

## Why migrations matter

Typing `ALTER TABLE` by hand on a live server leaves no record, and your teammate's copy no longer matches. A migration file says what changed and when, runs the same way everywhere, and can be reviewed before it touches real data.

## In real work

Before any manual `UPDATE` or `DELETE`, ==run a `SELECT` with the same `WHERE` first== and look at what it matches. Keep schema changes in migration files under version control, so every environment gets the same structure. And remember that a backup you have never restored is only a hope, not a plan.
