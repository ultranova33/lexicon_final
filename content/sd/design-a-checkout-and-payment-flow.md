---
{
 "title": "Design checkout and payments",
 "topic": "Design a checkout and payment flow",
 "slug": "design-a-checkout-and-payment-flow",
 "track": "sd",
 "order": 29,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "The network dies right after you tap Pay. Did you pay or not?",
 "byte": "In payments, \"I don't know yet\" is a real state, and your code must have it.",
 "teaser": "Next stop: design an LLM chat service.",
 "explain": "how to charge once even when requests fail and repeat",
 "sources": [
  {
   "title": "Stripe docs: Idempotent requests",
   "url": "https://docs.stripe.com/api/idempotent_requests"
  },
  {
   "title": "Stripe: Ledger, tracking money movement",
   "url": "https://stripe.dev/blog/ledger-stripe-system-for-tracking-and-validating-money-movement"
  },
  {
   "title": "Stripe: Payment APIs, the first 10 years",
   "url": "https://stripe.dev/blog/payment-api-design"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Webhook",
   "def": "A call a provider makes to your server when something happens."
  }
 ],
 "quiz": [
  {
   "q": "An idempotency key ensures a retried request",
   "options": [
    "Is faster",
    "Has the effect only once",
    "Is encrypted"
   ],
   "answer": 1,
   "why": "The server returns the earlier result."
  },
  {
   "q": "The amount to charge should be decided by",
   "options": [
    "The user's URL",
    "The server",
    "The browser"
   ],
   "answer": 1,
   "why": "Anything from the client can be altered."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your call to the payment gateway times out. What is the safest next step?",
    "options": [
     "Assume failure and charge again as new",
     "Mark it pending and check its status",
     "Mark it paid"
    ],
    "answer": 1,
    "why": "The charge may have happened."
   }
  }
 ],
 "checked": false
}
---

## Requirements

Turn a cart into a paid order. Never charge twice. Never lose a paid order. Correctness matters more than speed.

## The flow

1. ==The server recalculates the price from its own data.==
2. It creates an order marked **pending** and reserves stock for a short time.
3. It creates a payment with the gateway, passing an idempotency key.
4. The user pays on the gateway's page or app, so card details never touch your server.
5. The gateway tells your server the result through a webhook.
6. The order becomes **paid** or **failed**.

## Why the webhook matters

The user's browser may close before returning. ==The webhook is the reliable signal.== Verify its signature, expect it more than once, and handle it so repeats change nothing.

{{predict}}

## Records

Keep a payments table with the order, amount in paise as an integer, status and the gateway's reference. A unique constraint on the idempotency key stops duplicates even when two requests race. Never edit history: a refund is a new record.

## Try it

Gateways such as Razorpay and Stripe offer test modes with fake cards. Make a test payment, then replay the webhook and check that your order is not processed twice.

## Where candidates slip

Marking an order paid because the browser landed on a success page is the classic one. Anyone can type that address. Trust only a verified webhook or a status check your server makes.

## A real ledger

Stripe wrote in 2024 that its Ledger is a log whose published entries are not edited or deleted, and that it uses double entry bookkeeping: money moves between accounts, so a flow that never completes leaves a balance that should not be there. ==Mistakes show up because the books do not clear.==

## What strong answers add

**Reconciliation:** a regular job compares your records with the gateway's and flags differences, because some messages will be lost. Release reserved stock when payment does not arrive in time, and decide what happens if it arrives late. Use a saga for order, stock and shipping if they are separate services. Mention that handling raw card data brings strict compliance rules, which is why most teams avoid touching it.
