---
{
 "title": "Why one line of SQL can make a query fly",
 "topic": "B-tree and hash indexes",
 "slug": "b-tree-and-hash-indexes",
 "track": "dbms",
 "order": 11,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your query crawls on a big table. One line can fix it. Which line?",
 "byte": "Without a useful index, a database may read every single row to find your one.",
 "teaser": "Next stop: reading a query plan, so you can prove your index is used.",
 "explain": "why indexes make reads faster and writes slower",
 "sources": [
  {
   "title": "PostgreSQL docs: Indexes introduction",
   "url": "https://www.postgresql.org/docs/current/indexes-intro.html"
  },
  {
   "title": "PostgreSQL docs: Index types",
   "url": "https://www.postgresql.org/docs/current/indexes-types.html"
  }
 ],
 "glossary": [
  {
   "term": "Index",
   "def": "A separate structure that helps the database find rows quickly."
  },
  {
   "term": "Sequential scan",
   "def": "Reading the whole table row by row."
  }
 ],
 "quiz": [
  {
   "q": "Which can a hash index handle in PostgreSQL?",
   "options": [
    "Ranges like > and <",
    "Only equality, using =",
    "Sorting by date"
   ],
   "answer": 1,
   "why": "Hash indexes only do simple equality."
  },
  {
   "q": "Which pattern can a B-tree help with?",
   "options": [
    "name LIKE '%kumar'",
    "name LIKE '%um%'",
    "name LIKE 'Kum%'"
   ],
   "answer": 2,
   "why": "The pattern must be anchored at the start. Some locales need extra setup."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You add ten indexes to a table that gets constant inserts. What happens to inserts?",
    "options": [
     "Nothing changes",
     "They get faster",
     "They get slower"
    ],
    "answer": 2,
    "why": "Every insert must also update the indexes."
   }
  }
 ],
 "checked": false
}
---

Imagine a `results` table with lakhs of rows, and a student searching for one roll number. Without help, the database reads every row and checks each one. This is a **sequential scan**.

## The index at the back of a book

To find "deadlock" in a textbook, you skip to the index, find the word and jump to the page. A database index does the same. Unlike a printed book, it must be updated every time the data changes.

## How a B-tree works

A B-tree ==keeps values in sorted order across a shallow tree==. The database starts at the top, picks the right branch, and repeats. A few hops replace a huge number of checks.

It is what PostgreSQL creates by default:

```
CREATE INDEX idx_roll ON results (roll_no);
```

Because it is sorted, a B-tree handles `=`, `<`, `>`, `BETWEEN`, `IN` and prefix searches like `LIKE 'CS21%'`.

## What about hash indexes?

A hash index turns the value into a hash and jumps to it. It answers only `=`. It cannot do ranges or sorting.

```
CREATE INDEX idx_email ON users USING HASH (email);
```

{{predict}}

## The price you pay

Each index takes disk space and must be kept in step with the table, which slows `INSERT`, `UPDATE` and `DELETE`. The PostgreSQL docs advise removing indexes that are rarely used.

## Try it with real tools

Run `EXPLAIN ANALYZE SELECT * FROM results WHERE roll_no = 'CS21B1042';` before and after creating the index. Look for `Seq Scan` changing to an index scan. On a tiny table PostgreSQL may still scan, because that really is cheaper.

## At scale

Building an index on a busy table normally blocks writes until it finishes. PostgreSQL offers `CREATE INDEX CONCURRENTLY` to let writes continue, with some caveats worth reading first.

So every index is a trade: ==faster reads for slower writes and more space==. Check the query plan instead of guessing.
