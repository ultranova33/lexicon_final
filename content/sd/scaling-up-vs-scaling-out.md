---
{
 "title": "Bigger machine or more machines",
 "topic": "Scaling up vs scaling out",
 "slug": "scaling-up-vs-scaling-out",
 "track": "sd",
 "order": 19,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "The server is at full load on results day. Buy a bigger one?",
 "byte": "Scaling out is easy for servers that remember nothing and hard for ones that remember everything.",
 "teaser": "Next stop: load balancers and reverse proxies.",
 "explain": "when to scale vertically and when to scale horizontally",
 "sources": [
  {
   "title": "Wikipedia: Scalability",
   "url": "https://en.wikipedia.org/wiki/Scalability"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Stateless",
   "def": "A server that keeps no user data between requests."
  }
 ],
 "quiz": [
  {
   "q": "Scaling vertically means",
   "options": [
    "Less code",
    "A bigger machine",
    "More machines"
   ],
   "answer": 1,
   "why": "More processor, memory or disk in one box."
  },
  {
   "q": "To scale web servers out easily, keep them",
   "options": [
    "Stateless",
    "Single threaded",
    "In one room"
   ],
   "answer": 0,
   "why": "Then any server can handle any request."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Login sessions are stored in each server's memory. You add a second server. What happens?",
    "options": [
     "Nothing changes",
     "Logins get faster",
     "Users may appear logged out"
    ],
    "answer": 2,
    "why": "The next request can reach a server that never saw the login."
   }
  }
 ],
 "checked": false
}
---

Traffic grows and one machine struggles. You have two directions.

## Think of a tea stall

You can hire a faster worker with a bigger stove, or open more counters. The first is simple until you cannot find anyone faster. The second needs a way to share customers.

## Scale up

Move to a bigger machine. Code stays the same, which is a real advantage. The limits: there is a largest machine you can buy, price climbs steeply near the top, and one machine is still one point of failure.

## Scale out

Add more machines and spread requests between them. Capacity can keep growing and one failure is survivable. In return you handle coordination, deployment to many machines and data that must be shared.

{{predict}}

## Make servers forgettable

Put sessions in a shared store such as Redis, or in a signed token. Put uploaded files in object storage instead of the local disk. ==Now any server can serve anyone==, and you can add or remove servers freely.

## Databases are harder

Common steps, roughly in order: better indexes and queries, a bigger machine, a cache, read replicas for read traffic, and only then splitting data across machines, called sharding. Sharding makes joins and transactions harder, so it is not the first move.

## Try it

Run two copies of a small web app on different ports. Store a counter in a variable, hit each in turn, and watch the counts disagree. Move the counter to a database and try again.

## In a real system

"Measure first" is the honest answer. A missing index can look like a need for ten servers. In an interview, ==find the bottleneck, name the cheapest fix==, and say what you would do when that fix runs out.
