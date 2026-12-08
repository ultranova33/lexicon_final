---
{
 "title": "Transactions across services",
 "topic": "Sagas and the outbox pattern",
 "slug": "sagas-and-the-outbox-pattern",
 "track": "hld",
 "order": 12,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Payment succeeded, but the order service crashed. Where did the money go?",
 "byte": "You cannot roll back an email. You can only send another one.",
 "teaser": "Next stop: strong against eventual consistency.",
 "explain": "how sagas and the outbox keep services in step",
 "sources": [
  {
   "title": "Microservices.io: Saga",
   "url": "https://microservices.io/patterns/data/saga.html"
  },
  {
   "title": "Microservices.io: Transactional outbox",
   "url": "https://microservices.io/patterns/data/transactional-outbox.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Compensating action",
   "def": "A new step that undoes the effect of an earlier one."
  }
 ],
 "quiz": [
  {
   "q": "A saga handles failure by",
   "options": [
    "Locking every database for hours",
    "Running compensating actions",
    "Ignoring it"
   ],
   "answer": 1,
   "why": "For example, refunding a charge."
  },
  {
   "q": "The outbox table is written",
   "options": [
    "In the same transaction as the business data",
    "After a day",
    "By the client"
   ],
   "answer": 0,
   "why": "So both are saved or neither is."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A service saves an order, then publishes an event as a separate step, and crashes between them. Result?",
    "options": [
     "The order exists but nobody is told",
     "Both happen",
     "Both are undone"
    ],
    "answer": 0,
    "why": "Two systems, no shared transaction."
   }
  }
 ],
 "checked": false
}
---

With one database, a transaction gives all or nothing. With separate services and databases, you lose that.

## Think of booking a trip

You book a train, then a hotel. The hotel is full, so you cancel the train. Nobody froze both companies while you decided. You undid the earlier step.

## Saga

A saga is a series of local transactions. If a later step fails, earlier ones are compensated:

1. Create order.
2. Reserve stock.
3. Charge payment.

If payment fails, release the stock and cancel the order.

In **choreography**, services react to each other's events. In **orchestration**, one coordinator tells them what to do, which is easier to follow when there are many steps.

## Outbox

Saving to a database and publishing to a broker are two actions, and a crash can separate them. So write the event into an `outbox` table in the same transaction.

```
BEGIN;
INSERT INTO orders (...) VALUES (...);
INSERT INTO outbox (type, payload) VALUES (...);
COMMIT;
```

A separate process reads the table and publishes, retrying until it succeeds.

{{predict}}

## Try it

Build both tables in PostgreSQL and a small script that publishes unsent rows, then marks them sent. Stop it between those two actions and restart. The event goes out twice, which is why consumers must be idempotent.

## Where candidates slip

Listing the happy steps and forgetting the undo for each is the usual gap. Draw a two column table, step and compensation. Also order the steps so the hardest one to reverse, such as sending a parcel, comes last.

## In a real system

Sagas are not isolated: others can see the order while it is half done, so show a status like "pending". Compensation can fail too, so retry it and alert a human if needed. Do not split into services early just to practise this. One database with a normal transaction is far simpler, and saying that is a sign of good judgement.
