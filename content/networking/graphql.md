---
{
 "title": "Let the client choose the fields",
 "topic": "GraphQL",
 "slug": "graphql",
 "track": "networking",
 "order": 23,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The mobile screen needs a name and a photo. The API sends forty fields. Why?",
 "byte": "One GraphQL query can fetch an order, its buyer and its items together.",
 "teaser": "Next stop: polling, server sent events and webhooks.",
 "explain": "what GraphQL solves and what it makes harder",
 "sources": [
  {
   "title": "Design Gurus: REST vs gRPC vs GraphQL",
   "url": "https://github.com/design-gurus/grokking-system-design/blob/main/cheat-sheets/rest-vs-grpc-vs-graphql.md"
  },
  {
   "title": "Stack Overflow blog: when to use gRPC vs GraphQL",
   "url": "https://stackoverflow.blog/2022/11/28/when-to-use-grpc-vs-graphql/"
  }
 ],
 "glossary": [
  {
   "term": "Schema",
   "def": "The typed description of everything a client may ask for."
  },
  {
   "term": "Resolver",
   "def": "A function that fetches one field."
  }
 ],
 "quiz": [
  {
   "q": "What problem does GraphQL mainly address?",
   "options": [
    "Clients getting too much or too little data",
    "Slow electricity",
    "Storing files"
   ],
   "answer": 0,
   "why": "The client names the fields it wants."
  },
  {
   "q": "Why is simple URL based HTTP caching harder with GraphQL?",
   "options": [
    "It cannot return JSON",
    "Many queries go to one endpoint, often as POST",
    "It has no server"
   ],
   "answer": 1,
   "why": "Caches cannot tell requests apart by URL alone."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A query lists 50 posts and each post's author, with a naive resolver. How many database queries are likely?",
    "options": [
     "Exactly 1",
     "None",
     "About 51"
    ],
    "answer": 2,
    "why": "One for the list, then one per post. This is the N plus 1 problem."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**GraphQL** is a query language for APIs. Instead of many fixed endpoints, there is usually one, and the client describes the shape of the data it wants.

```
query {
  order(id: 42) {
    status
    buyer { name }
    items { title price }
  }
}
```

The reply has exactly that shape.

{{predict}}

## Why teams use it

- ==No over fetching and no chain of calls to assemble one screen==.
- A typed schema documents itself and catches mistakes early.
- Web and mobile apps can ask for different fields without new endpoints.

Changes to data use **mutations**, and live updates use **subscriptions**.

## Behind the curtain

Each field is filled by a **resolver**. That is flexible, and it hides a trap. Fetching 50 posts and then each author separately fires 51 queries. The usual fix is batching: collect the author IDs and fetch them in one go, with a tool often called a data loader.

## New things to guard

Clients write the queries, so one can ask for something enormous or deeply nested. Limit query depth and cost, and paginate lists. Check permissions inside resolvers, field by field where needed, not only at the front door.

## Errors and caching

Replies often come back with status 200 and an `errors` list, so monitoring must look inside. Ordinary HTTP caching works less naturally, so clients and servers add their own caching.

## Evolving without versions

Because clients list the fields they use, you can add new fields freely without disturbing anyone. Old fields can be marked deprecated, watched until nobody asks for them, and then removed. Many teams use this to avoid keeping several versions of an API alive.

## A good first experiment

Point a GraphQL playground at a public API and explore the schema. Autocomplete shows what exists, which is a pleasant way to see why types matter.

## Choosing

If you have a few simple resources and one client, REST is less work. GraphQL earns its place when many screens need different slices of connected data. ==It moves complexity from the client to the server, it does not remove it==.
