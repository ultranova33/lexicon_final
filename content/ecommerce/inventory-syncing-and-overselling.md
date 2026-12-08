---
{
 "title": "Selling the last one only once",
 "topic": "Inventory syncing and overselling",
 "slug": "inventory-syncing-and-overselling",
 "track": "ecommerce",
 "order": 5,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "One phone left. Two people tap buy. Who gets the apology email?",
 "byte": "Checking stock and then reducing it as two steps is how shops sell things they do not have.",
 "teaser": "Next stop: product search and filters.",
 "explain": "how reservations and atomic updates prevent overselling",
 "sources": [
  {
   "title": "PostgreSQL docs: UPDATE",
   "url": "https://www.postgresql.org/docs/current/sql-update.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Reservation",
   "def": "Stock set aside for a buyer for a limited time."
  }
 ],
 "quiz": [
  {
   "q": "The safest single step decrement is",
   "options": [
    "Read, wait, then write",
    "UPDATE with a condition that stock is enough",
    "Ask the browser"
   ],
   "answer": 1,
   "why": "Check and change happen together."
  },
  {
   "q": "A reservation should",
   "options": [
    "Last forever",
    "Delete the product",
    "Expire if payment does not follow"
   ],
   "answer": 2,
   "why": "Otherwise stock stays stuck."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two requests both read stock = 1, then both write stock = 0. How many orders were accepted?",
    "options": [
     "1",
     "0",
     "2"
    ],
    "answer": 2,
    "why": "Both saw one item available."
   }
  }
 ],
 "checked": false
}
---

**Overselling** is accepting more orders than you have items. It means cancellations and angry customers.

## Think of the last samosa

Two friends see it, both say "mine" and walk to pay. The seller must decide at the moment of claiming, not at the moment of looking.

## One atomic step

```
UPDATE inventory
SET quantity = quantity - 1
WHERE variant_id = 42 AND quantity >= 1;
```

If one row changed, you got it. If none, it is sold out. ==The database serialises competing updates to the same row.==

{{predict}}

## Reserve, then confirm

1. At checkout, move stock from available to **reserved**.
2. Payment succeeds: the reservation becomes a sale.
3. Payment fails or times out: release it.

Keep the numbers separate: on hand, reserved and available.

## Many systems, one truth

Stock changes in warehouses, shops and several selling channels. Pick one system as the **source of truth** and send changes to others as events. Those copies lag a little, so a product page may say "in stock" briefly after it is gone. ==The final claim must be checked at the source.==

## Very hot items

Thousands competing for one row queue up. Some systems keep a counter in Redis and decrement atomically, or split stock into several buckets, then reconcile with the database.

## Try it

Create the table with one item and run the update from two database sessions at once, each inside a transaction. Watch the second wait and then change zero rows.

## A mistake to avoid

Releasing a reservation twice adds stock that does not exist. Tie each release to the reservation record and mark it released in the same step.

## Business choice

Some shops deliberately allow a little overselling for items they can restock quickly. A cinema seat cannot be restocked. Decide ==which mistake is cheaper==, an unsold item or a cancelled order, and design for that. Run a regular count too, since software and shelves always drift.
