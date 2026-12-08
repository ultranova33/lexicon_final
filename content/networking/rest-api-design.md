---
{
 "title": "Designing an API people can guess",
 "topic": "REST API design",
 "slug": "rest-api-design",
 "track": "networking",
 "order": 21,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Is it /getUserOrders, /orders?user=5 or /users/5/orders? Does it matter?",
 "byte": "A good API lets you predict the next endpoint without reading the docs.",
 "teaser": "Next stop: gRPC, when services talk mostly to each other.",
 "explain": "how to shape resources, methods and status codes in a REST API",
 "sources": [
  {
   "title": "Design Gurus: REST vs gRPC vs GraphQL",
   "url": "https://github.com/design-gurus/grokking-system-design/blob/main/cheat-sheets/rest-vs-grpc-vs-graphql.md"
  }
 ],
 "glossary": [
  {
   "term": "Resource",
   "def": "A thing the API exposes, such as an order."
  },
  {
   "term": "Idempotent",
   "def": "Repeating the request has the same effect as doing it once."
  }
 ],
 "quiz": [
  {
   "q": "Which status code suits a newly created item?",
   "options": [
    "404 Not Found",
    "201 Created",
    "500 Internal Server Error"
   ],
   "answer": 1,
   "why": "201 tells the client something new now exists."
  },
  {
   "q": "Which method is not idempotent by default?",
   "options": [
    "GET",
    "PUT",
    "POST"
   ],
   "answer": 2,
   "why": "Sending a POST twice can create two things."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A client times out and resends the same DELETE for one order. What should happen?",
    "options": [
     "The order stays deleted, with no extra damage",
     "A second order is deleted",
     "The order comes back"
    ],
    "answer": 0,
    "why": "DELETE is meant to be idempotent."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**REST** is a style for building APIs on top of HTTP. You expose **resources** as URLs and act on them with HTTP methods.

{{predict}}

## Nouns in the path, verbs in the method

```
GET    /orders        list orders
POST   /orders        create one
GET    /orders/42     read one
PATCH  /orders/42     change part of it
DELETE /orders/42     remove it
```

Use plural nouns. If you are writing `/createOrder`, the method is already saying "create".

## Say what happened

Status codes are part of the contract:

- 200 OK, 201 Created, 204 No Content
- 400 bad input, 401 not signed in, 403 not allowed, 404 not found
- 429 too many requests
- 500 the server failed

==Returning 200 with an error inside the body confuses clients, caches and monitoring==.

## Safe to retry?

`GET`, `PUT` and `DELETE` are meant to be **idempotent**: doing them twice leaves things as doing them once. `POST` is not. For actions like payments, accept an idempotency key so a retry does not charge twice.

## Lists need limits

Never return a million rows. Paginate:

```
GET /orders?limit=20&after=981
```

A cursor like `after` stays correct when new rows arrive, while page numbers can skip or repeat items.

## Living with change

Adding a field is usually safe. Renaming or removing one breaks clients, so version the API or support both for a while.

## Helpful errors

An error body should say what went wrong in a form code can read and a human can act on:

```
{ "error": "invalid_quantity", "message": "Quantity must be at least 1." }
```

Keep the same shape everywhere, so clients can handle errors in one place. Never include stack traces or database details, which help attackers more than users.

## Document it

An OpenAPI file describes endpoints, inputs and replies in one place. Tools can turn it into readable docs and client code, which saves your teammates from guessing.

## Security basics

Check on every request that this user may access this particular item. Changing `/orders/42` to `/orders/43` should not reveal a stranger's order. ==Authentication says who you are, authorisation says what you may touch==.
