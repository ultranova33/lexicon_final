---
{
 "title": "Why you should not open a fresh line each time",
 "topic": "Connection pooling",
 "slug": "connection-pooling",
 "track": "dbms",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your site gets busy and the database says: too many connections. Now what?",
 "byte": "Reusing a small set of connections often serves more users than opening thousands.",
 "teaser": "Next stop: changing a schema while people are using it.",
 "explain": "how a connection pool works and how to size it",
 "sources": [
  {
   "title": "Schema changes without downtime in PostgreSQL",
   "url": "https://medium.com/@philmcc/best-postgresql-migration-tools-schema-changes-without-downtime-4f2ed92e0a13"
  },
  {
   "title": "PgBouncer documentation",
   "url": "https://www.pgbouncer.org/"
  }
 ],
 "glossary": [
  {
   "term": "Pool",
   "def": "A set of ready connections that requests borrow and return."
  },
  {
   "term": "Pooler",
   "def": "A separate service that pools connections for many clients."
  }
 ],
 "quiz": [
  {
   "q": "Why is opening a connection costly?",
   "options": [
    "It prints paperwork",
    "It rebuilds all tables",
    "Network setup, authentication and server resources"
   ],
   "answer": 2,
   "why": "PostgreSQL also starts a process per connection."
  },
  {
   "q": "What must code do after borrowing a connection?",
   "options": [
    "Return it, even after an error",
    "Keep it for ever",
    "Close the database"
   ],
   "answer": 0,
   "why": "Leaked connections slowly empty the pool."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Twenty app instances each hold a pool of 20 connections. The database allows 100. What happens?",
    "options": [
     "The limit rises automatically",
     "Connections are refused once the limit is hit",
     "Each instance gets 20 anyway"
    ],
    "answer": 1,
    "why": "Twenty times twenty is four hundred."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Connecting to a database takes work: a network handshake, encryption, a password check and memory on the server. Doing that for every request wastes time, and servers cap how many connections they accept.

{{predict}}

## The pool

A **connection pool** keeps a handful of open connections. A request borrows one, runs its queries and returns it.

```
const client = await pool.connect();
try {
  await client.query('SELECT 1');
} finally {
  client.release();
}
```

==Always release in a finally block==. One forgotten path leaks a connection, and eventually every request waits for one that never comes back.

## Bigger is not better

A database has limited processors and disks. Hundreds of queries running at once mostly queue and compete. A modest pool with a short wait often gives better throughput. Start small, load test and watch.

## Count across the whole system

The limit applies to the sum of all your app instances, background jobs and tools. Autoscaling can quietly multiply pools until the database refuses everyone.

## Serverless and poolers

Serverless functions start and stop constantly, each wanting its own connection. An external **pooler** such as PgBouncer sits in between and shares a few real connections among many clients.

In **transaction mode**, a client holds a real connection only for one transaction. That is very efficient, but features tied to a session, such as some prepared statements or session settings, may not work. Check your driver's options.

## Sizing by measurement

Watch two numbers under load: how long requests wait to borrow a connection, and how busy the database processor is. Long waits with an idle database suggest the pool is too small. A saturated database with short waits means more connections would only add to the crowd.

## Symptoms to recognise

- Requests hang, then time out: the pool is exhausted.
- "Too many connections": the total is too high.

==Long transactions hold connections hostage==, so never wait on a slow external service while a transaction is open.
