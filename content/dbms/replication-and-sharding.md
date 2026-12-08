---
{
 "title": "Copies and slices",
 "topic": "Replication and sharding",
 "slug": "replication-and-sharding",
 "track": "dbms",
 "order": 13,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "One database cannot keep up. Copy it, or cut it into pieces?",
 "byte": "Replicas help you read more. They do not help you write more.",
 "teaser": "Next stop: the CAP theorem.",
 "explain": "what replication and sharding each solve",
 "sources": [
  {
   "title": "PostgreSQL docs: High availability and replication",
   "url": "https://www.postgresql.org/docs/current/high-availability.html"
  },
  {
   "title": "MongoDB docs: Sharding",
   "url": "https://www.mongodb.com/docs/manual/sharding/"
  },
  {
   "title": "Stripe: Zero downtime data migrations",
   "url": "https://stripe.dev/blog/how-stripes-document-databases-supported-99.999-uptime-with-zero-downtime-data-migrations"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Shard key",
   "def": "The column used to decide which shard holds a row."
  }
 ],
 "quiz": [
  {
   "q": "In single leader replication, writes go to",
   "options": [
    "Any replica",
    "The client's disk",
    "The leader"
   ],
   "answer": 2,
   "why": "Replicas copy the leader's changes."
  },
  {
   "q": "Sharding splits",
   "options": [
    "Columns into emails",
    "Different rows across machines",
    "The same data onto every machine"
   ],
   "answer": 1,
   "why": "Each shard holds a subset."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You shard orders by order date. Where do today's writes go?",
    "options": [
     "Spread evenly",
     "Nowhere",
     "Mostly to one shard"
    ],
    "answer": 2,
    "why": "All new rows fall in the newest range, a hot spot."
   }
  }
 ],
 "checked": false
}
---

Two different problems, two different tools: surviving failure and serving reads, or holding more than one machine can.

## Think of a library

Opening branches with **the same books** lets more people read and keeps service going if one burns down. Splitting the collection **by subject** across buildings holds more books, but now you must know which building to visit.

## Replication

One **leader** takes writes and sends its changes to **followers**. Followers can serve reads and one can be promoted if the leader fails.

- **Synchronous:** the leader waits for a follower. Safer, slower.
- **Asynchronous:** the leader does not wait. Faster, but followers lag and recent writes can be lost in a failover.

## Sharding

Rows are divided across machines by a **shard key**.

- **Range:** by value ranges. Good for range queries, risky for hot spots.
- **Hash:** by a hash of the key. Even spread, poor for ranges.

{{predict}}

==Choosing the shard key is the big decision==, because changing it later means moving data. A good key spreads load and keeps data that is queried together on the same shard, such as all of one user's orders.

## What gets harder

Joins and transactions across shards, unique constraints across the whole set, and reports that must ask every shard.

## Try it

Simulate it: put user rows into four lists using `user_id % 4`, then answer "all orders of one user" and "total sales today". Notice which question touches one shard and which touches all.

## Moving data while it is in use

Stripe described, in 2024, how it moves chunks of data between shards without downtime: copy a snapshot, keep replaying the changes made since, check that both sides match, then switch traffic. Each of its shards is also replicated, so the two ideas work together.

## Order of moves

First fix queries and indexes, then use a bigger machine and a cache, then add read replicas. ==Shard only when writes or size truly demand it.== And a replica is not a backup: a mistaken `DELETE` is copied to every replica faithfully and quickly. Keep separate backups and practise restoring them.
