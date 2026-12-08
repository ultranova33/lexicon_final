---
{
 "title": "From \"buy\" to doorstep",
 "topic": "Order management systems",
 "slug": "order-management-systems",
 "track": "ecommerce",
 "order": 7,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your order says \"shipped\" but you were never charged. How could that happen?",
 "byte": "An order is less a row than a story with a strict list of possible next chapters.",
 "teaser": "Next stop: flash sales and Tatkal.",
 "explain": "how an order moves through states across services",
 "sources": [
  {
   "title": "Wikipedia: Order management system",
   "url": "https://en.wikipedia.org/wiki/Order_management_system"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Fulfilment",
   "def": "Picking, packing and delivering an order."
  }
 ],
 "quiz": [
  {
   "q": "A good way to control order status is",
   "options": [
    "Free text",
    "Many loose true or false flags",
    "A state machine"
   ],
   "answer": 2,
   "why": "Only allowed transitions happen."
  },
  {
   "q": "A partial shipment means",
   "options": [
    "The order is deleted",
    "Some items are sent separately from others",
    "Payment is optional"
   ],
   "answer": 1,
   "why": "Status may need to be tracked per item."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A warehouse message \"shipped\" arrives twice. What should the system do?",
    "options": [
     "Ignore the repeat safely",
     "Cancel the order",
     "Ship two parcels"
    ],
    "answer": 0,
    "why": "Handlers must be idempotent."
   }
  }
 ],
 "checked": false
}
---

Taking money is the start. An **order management system** follows the order until it is delivered, returned or cancelled.

## Think of a tailor's register

Each piece moves from received, to stitching, to ready, to collected. A shirt cannot be collected before it is stitched, and the register shows who did what.

## The states

```
PLACED -> PAID -> PACKED -> SHIPPED -> DELIVERED
   \-> CANCELLED       RETURNED -> REFUNDED
```

==Only listed moves are allowed.== Record every change with time and source.

## What it coordinates

Payment, stock reservation, warehouse, courier, notifications, invoices and refunds. These are often separate systems that talk through events.

## When messages misbehave

Events can arrive late, twice or out of order. Make handlers safe to repeat, and reject moves that do not fit the current state.

```
UPDATE orders SET status = 'SHIPPED'
WHERE id = 7 AND status = 'PACKED';
```

{{predict}}

## Real life is messy

One order may ship in two parcels. One item may be cancelled while others continue. A cash on delivery order is paid at the end, not the start. So many systems ==track status per item== and derive the order's overall status from those.

## Try it

Track a real order and write down each status you see and when. Then draw the state diagram, including what the user can do in each state: cancel, change address, return.

## A mistake to avoid

Letting any service write the status directly soon gives impossible histories. Give one service ownership of the order state. Others report what happened, such as "parcel handed to courier", and the owner decides whether that moves the order forward.

## Design advice

Keep an append only **history** table. When support asks why a refund happened, the answer is there. Add a job that finds ==stuck orders==, such as paid but not packed for too long, because some messages will be lost. Showing users an honest status, even "we are checking your payment", prevents many repeat orders and support calls.
