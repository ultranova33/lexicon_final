---
{
 "title": "One front door for many services",
 "topic": "API gateways",
 "slug": "api-gateways",
 "track": "hld",
 "order": 6,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Ten services, and each one checks your login its own way. What could go wrong?",
 "byte": "A gateway should carry the luggage, not run the business.",
 "teaser": "Next stop: consistent hashing.",
 "explain": "what belongs in an API gateway and what does not",
 "sources": [
  {
   "title": "Microsoft: API gateway pattern",
   "url": "https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Microservice",
   "def": "A small service that owns one part of an application."
  }
 ],
 "quiz": [
  {
   "q": "A typical gateway job is",
   "options": [
    "Authentication and rate limiting",
    "Storing all user data",
    "Training models"
   ],
   "answer": 0,
   "why": "Concerns shared by every service."
  },
  {
   "q": "A risk of a gateway is",
   "options": [
    "It removes the network",
    "It stops logging",
    "It can become a bottleneck or single point of failure"
   ],
   "answer": 2,
   "why": "Everything passes through it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Where should the rule \"premium users get free delivery\" live?",
    "options": [
     "In the mobile icon",
     "In the gateway",
     "In the order or pricing service"
    ],
    "answer": 2,
    "why": "That is business logic, which belongs to a service."
   }
  }
 ],
 "checked": false
}
---

When an application is split into services, clients should not need to know all of them. An **API gateway** is the single entry point.

## Think of a college front office

You walk to one desk. They check your ID and send you to accounts or the library. They do not mark your exam papers. A gateway should be equally modest.

## What it usually does

- Routes each path to the right service.
- Checks authentication.
- Applies rate limits.
- Records logs and request IDs.
- Ends the encrypted connection.
- Sometimes combines several calls into one reply.

{{predict}}

## How it differs from a load balancer

A load balancer spreads traffic across copies of one service. A gateway decides **which** service and applies rules on the way. Large systems often use both: the gateway picks the service, and balancing picks the copy.

## Different clients

A phone on a slow network wants one compact response, while a web page can take more. Some teams build a separate backend for each kind of client, often called backend for frontend.

## Try it

Write a tiny gateway in your favourite language: forward `/users` to one local server and `/orders` to another, and reject any request without a token header. Then add a log line with a random request ID and pass it along.

## In a real system

Keep it thin. Once discount rules and database queries creep in, every team must change the same component, and one bad deploy takes down everything. Services should still check permissions on what they own, since "it came through the gateway" is not proof a user may see another user's order. Run several copies and set timeouts so one slow service cannot tie up the front door.
