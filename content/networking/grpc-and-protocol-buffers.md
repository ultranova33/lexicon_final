---
{
 "title": "Calling another service like a function",
 "topic": "gRPC and protocol buffers",
 "slug": "grpc-and-protocol-buffers",
 "track": "networking",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Two of your own services chat thousands of times a second. Is JSON the best they can do?",
 "byte": "gRPC sends compact binary messages described by a shared schema.",
 "teaser": "Next stop: GraphQL, where the client picks the fields.",
 "explain": "when gRPC and protocol buffers are worth using",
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
   "term": "RPC",
   "def": "Calling a procedure that runs on another machine."
  },
  {
   "term": "Protocol buffers",
   "def": "A compact binary format with a typed schema."
  }
 ],
 "quiz": [
  {
   "q": "What does gRPC generate from a .proto file?",
   "options": [
    "A database",
    "A user interface",
    "Typed client and server code"
   ],
   "answer": 2,
   "why": "Both sides share one definition."
  },
  {
   "q": "Why is calling gRPC directly from a web page awkward?",
   "options": [
    "Browsers do not expose the needed HTTP/2 controls",
    "Browsers cannot send data",
    "It only works on phones"
   ],
   "answer": 0,
   "why": "A proxy such as gRPC-Web is commonly used."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You remove a field from a message and later reuse its number for something else. What can happen?",
    "options": [
     "Nothing at all",
     "Old and new programs misread each other's data",
     "The network speeds up"
    ],
    "answer": 1,
    "why": "The number, not the name, identifies a field on the wire."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

With **gRPC** you call a method on another service almost as if it were local. The framework handles packing the data, sending it and unpacking the reply.

{{predict}}

## Start with the contract

You describe messages and services in a `.proto` file:

```
message OrderRequest { int64 id = 1; }
message Order { int64 id = 1; string status = 2; }
service Orders { rpc Get(OrderRequest) returns (Order); }
```

A tool generates typed code for your languages. A Go service and a Java service can share the same definition.

## Why it is quick

Messages are encoded with **protocol buffers**, a compact binary format, and travel over HTTP/2. ==Smaller messages and one reused connection make it efficient for service to service traffic==.

## Four call shapes

- One request, one reply.
- Server streaming: one request, many replies.
- Client streaming: many requests, one reply.
- Two way streaming, useful for chat or live telemetry.

## Changing the schema safely

Fields are identified by their numbers. Add new fields with new numbers, and old programs simply ignore them. ==Never reuse a field number==; mark removed ones as reserved.

## The trade-offs

You cannot read the traffic by eye or poke it from a browser address bar. Browser support needs a translating layer. Debugging needs tools such as `grpcurl`.

## Errors have their own codes

gRPC replies carry a status such as `OK`, `NOT_FOUND`, `UNAVAILABLE` or `DEADLINE_EXCEEDED`. Treat them differently: retrying an unavailable service with a growing delay can help, while retrying a request for something that does not exist never will.

## Load balancing surprise

Because one connection is reused for many calls, a simple connection level balancer may send all of them to the same server. Use a balancer that understands HTTP/2 requests.

## It is still a network

A remote call can be slow, fail or succeed without you hearing back. Set a **deadline** on every call, and retry only operations that are safe to repeat.

A common arrangement: REST or GraphQL for the outside world, gRPC between internal services.
