---
{
 "title": "The traffic police of your servers",
 "topic": "Load balancers and reverse proxies",
 "slug": "load-balancers-and-reverse-proxies",
 "track": "sd",
 "order": 20,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You have three servers. How does your phone know which one to talk to?",
 "byte": "The load balancer that protects you from failure needs a backup of its own.",
 "teaser": "Next stop: consistent hashing.",
 "explain": "how a load balancer picks a server and skips broken ones",
 "sources": [
  {
   "title": "NGINX docs: HTTP load balancing",
   "url": "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Health check",
   "def": "A regular test of whether a server can take traffic."
  }
 ],
 "quiz": [
  {
   "q": "Round robin means",
   "options": [
    "Always using the first",
    "Picking the biggest",
    "Giving requests to servers in turn"
   ],
   "answer": 2,
   "why": "Simple and fair when requests cost about the same."
  },
  {
   "q": "A layer 7 balancer can route by",
   "options": [
    "URL path",
    "Cable colour",
    "Only the port"
   ],
   "answer": 0,
   "why": "It reads the HTTP request."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "One of three servers crashes. With health checks, what do users mostly see?",
    "options": [
     "One in three requests fails forever",
     "Traffic moves to the other two",
     "The whole site stops"
    ],
    "answer": 1,
    "why": "The broken server is taken out of rotation."
   }
  }
 ],
 "checked": false
}
---

Users know one address. Behind it sit many servers. Something in front has to share the work.

## Think of a bank's token system

One entrance, several counters, and a screen that sends you to a free one. If a clerk leaves, the screen stops sending people there. A balancer makes that choice thousands of times a second.

## Reverse proxy and load balancer

A **reverse proxy** receives requests on behalf of your servers. It can end the encrypted connection, serve cached files, compress responses and hide internal addresses. A **load balancer** ==spreads requests across several servers==. One tool often does both.

## Choosing a server

- **Round robin:** take turns.
- **Least connections:** pick the least busy.
- **Hashing:** the same client or key goes to the same server.

{{predict}}

## Layer 4 and layer 7

A layer 4 balancer forwards connections using addresses and ports, without reading the content. A layer 7 balancer understands HTTP, so it can send `/images` to one group and `/api` to another.

## Try it

Run two small servers on ports 3001 and 3002 and put NGINX in front with an `upstream` block listing both. Refresh and watch the replies alternate. Stop one server and refresh again.

## Releasing without downtime

The balancer also makes updates calmer. Take one server out, wait for its current requests to finish, update it, check its health and put it back. Repeat for the rest. This is a rolling deploy, and users should not notice it.

## In a real system

Avoid "sticky sessions" if you can, because pinning users to one server undermines even spreading and loses their state when it dies. Health checks should test something meaningful, but not so much that one slow database marks every server dead at once. Draw two balancers, or a managed service, so ==the front door is not a single point of failure==.
