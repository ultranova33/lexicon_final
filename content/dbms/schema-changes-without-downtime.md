---
{
 "title": "Renovating while people live there",
 "topic": "Schema changes without downtime",
 "slug": "schema-changes-without-downtime",
 "track": "dbms",
 "order": 23,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "You must rename a column. The app is running right now. How?",
 "byte": "Expand first, move over gradually, contract last.",
 "teaser": "Next stop: Redis and key-value stores.",
 "explain": "how to change a database schema without taking the app down",
 "sources": [
  {
   "title": "Schema changes without downtime in PostgreSQL",
   "url": "https://medium.com/@philmcc/best-postgresql-migration-tools-schema-changes-without-downtime-4f2ed92e0a13"
  }
 ],
 "glossary": [
  {
   "term": "Migration",
   "def": "A versioned script that changes the database."
  },
  {
   "term": "Backfill",
   "def": "Filling a new column with values for old rows."
  }
 ],
 "quiz": [
  {
   "q": "What is the first step of expand and contract?",
   "options": [
    "Add the new structure alongside the old",
    "Delete the old column",
    "Switch the server off"
   ],
   "answer": 0,
   "why": "Both versions of the code must work."
  },
  {
   "q": "Why backfill in small batches?",
   "options": [
    "To use more disk",
    "To avoid long locks and heavy load",
    "Because SQL forbids large updates"
   ],
   "answer": 1,
   "why": "Short transactions let normal traffic continue."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You rename a column in one step while old app servers are still running. What happens to them?",
    "options": [
     "They update themselves",
     "Nothing changes",
     "Their queries start failing"
    ],
    "answer": 2,
    "why": "Old code still asks for the old name."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

During a deployment, old and new versions of your application often run side by side. A schema change must keep **both** working.

{{predict}}

## Expand and contract

Say you are replacing `fullname` with `display_name`.

1. **Expand**: add `display_name`, allowing it to be empty.
2. Deploy code that writes both columns.
3. **Backfill** old rows in batches.
4. Deploy code that reads the new column.
5. Stop writing the old one.
6. **Contract**: drop `fullname`.

==Never remove something while any running code still depends on it==.

## Mind the locks

Some changes need a lock that blocks reads or writes while they run. On a large table that can freeze your app.

- In PostgreSQL, build indexes with `CREATE INDEX CONCURRENTLY`.
- Set a `lock_timeout`, so a migration gives up instead of making everyone queue behind it.
- Check how your database version handles adding columns and constraints.

## Batching a backfill

```
UPDATE users SET display_name = fullname
WHERE id BETWEEN 1 AND 5000
  AND display_name IS NULL;
```

Run the next range, pause briefly and continue. One enormous update holds locks for a long time and swells the log.

## Keep migrations in code

Store numbered migration files with the application, review them like any change and run them the same way in every environment. Test on a copy with realistic size; a change that is instant on 100 rows may take an hour on 100 million.

## Adding a required column

Adding a rule that a column must have a value can fail or lock when old rows are empty. Add it as optional, teach the code to fill it, backfill the old rows, and only then add the rule. Each step is small, reversible and easy to check before moving on.

## Have a way back

Dropping a column destroys data, and rolling back the code will not bring it back. ==Take a backup and leave the destructive step until you are sure==, perhaps days later.
