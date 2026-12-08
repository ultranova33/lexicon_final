---
{
 "title": "Choosing where data lives",
 "topic": "SQL vs NoSQL",
 "slug": "sql-vs-nosql",
 "track": "dbms",
 "order": 15,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "\"Use MongoDB, it scales.\" Does it? For what?",
 "byte": "NoSQL is not one kind of database. It is several very different ones.",
 "teaser": "Last stop on this track. Try operating systems next.",
 "explain": "how to pick a database from your access patterns",
 "sources": [
  {
   "title": "MongoDB: SQL to MongoDB mapping",
   "url": "https://www.mongodb.com/docs/manual/reference/sql-comparison/"
  },
  {
   "title": "PostgreSQL docs: JSON types",
   "url": "https://www.postgresql.org/docs/current/datatype-json.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Access pattern",
   "def": "The way your application reads and writes data."
  }
 ],
 "quiz": [
  {
   "q": "A document database stores",
   "options": [
    "Records as JSON like documents",
    "Only images",
    "Nothing permanent"
   ],
   "answer": 0,
   "why": "Related data is often nested together."
  },
  {
   "q": "Friends of friends queries suit",
   "options": [
    "FTP",
    "A graph database",
    "A spreadsheet"
   ],
   "answer": 1,
   "why": "Relationships are first class there."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You need money transfers with strict rules across several tables. Safest first choice?",
    "options": [
     "A relational database",
     "Text files",
     "A cache only"
    ],
    "answer": 0,
    "why": "Transactions and constraints are its strength."
   }
  }
 ],
 "checked": false
}
---

Pick a database by asking how you will use the data, not by what is fashionable.

## Think of storage furniture

A filing cabinet with strict labelled folders, a set of boxes holding whatever each project needs, and a wall of numbered lockers. Each makes some retrievals easy and others awkward.

## Relational (SQL)

Tables, a defined schema, joins, constraints and ACID transactions. PostgreSQL and MySQL are common. ==Strong when data is related and correctness matters.==

## NoSQL families

- **Key value:** look up by key, very fast. Redis, DynamoDB.
- **Document:** JSON like documents with flexible fields. MongoDB.
- **Wide column:** huge write volumes across many machines. Cassandra.
- **Graph:** nodes and edges. Neo4j.

{{predict}}

## The trade

Many NoSQL systems make spreading data across machines easier, often by limiting joins or multi record transactions, though several now support transactions. Flexible schema does not mean no schema: ==your application code ends up enforcing it==.

In document stores you design around queries: data read together is often stored together, even if that duplicates it.

## Not either or

PostgreSQL has a `jsonb` type for flexible fields inside a relational table. Large systems often use several stores: a relational database as the source of truth, a cache for hot reads and a search engine for text search. Each added store is one more thing to keep in step and operate.

## Try it

Model a blog with posts and comments twice: as two tables in SQLite and as one JSON document per post. Then answer "all comments by one user" in both and notice which is awkward.

## A sensible default

For a student or early product, ==start with a relational database==. Move a particular workload elsewhere when you can name the problem: a measured limit, or a query shape the relational model handles badly. In an interview, state the main reads and writes first, then let the choice follow from them.
