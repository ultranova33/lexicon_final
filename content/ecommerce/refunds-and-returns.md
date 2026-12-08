---
{
 "title": "Sending money back",
 "topic": "Refunds and returns",
 "slug": "refunds-and-returns",
 "track": "ecommerce",
 "order": 18,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A customer returns one of three items, bought with a coupon. How much do they get?",
 "byte": "A refund is a new money movement, not an erased payment.",
 "teaser": "Next stop: double entry ledgers, the way to keep money straight.",
 "explain": "how returns and refunds should be tracked",
 "sources": [
  {
   "title": "Stripe docs: refunds",
   "url": "https://docs.stripe.com/refunds"
  },
  {
   "title": "Razorpay docs: refunds",
   "url": "https://razorpay.com/docs/payments/refunds/"
  }
 ],
 "glossary": [
  {
   "term": "Partial refund",
   "def": "Returning only some of the amount paid."
  },
  {
   "term": "Chargeback",
   "def": "A reversal forced through the customer's bank."
  }
 ],
 "quiz": [
  {
   "q": "What should you do to the original payment record when refunding?",
   "options": [
    "Delete it",
    "Keep it and add a refund record",
    "Change its amount to zero"
   ],
   "answer": 1,
   "why": "History must show both movements."
  },
  {
   "q": "A chargeback differs from a refund because",
   "options": [
    "It is always instant",
    "The merchant chooses it",
    "It is started through the customer's bank"
   ],
   "answer": 2,
   "why": "The merchant may need to submit evidence."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A refund request times out and your code sends it again with no safeguard. What could happen?",
    "options": [
     "The customer is refunded twice",
     "The first refund is cancelled",
     "Nothing can go wrong"
    ],
    "answer": 0,
    "why": "Use an idempotency key so retries are harmless."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Selling is half the story. Returns, cancellations and failed deliveries send things and money the other way.

{{predict}}

## Two separate journeys

The **goods** go: requested, picked up, received, checked. The **money** goes: initiated, processing, completed or failed. Track them separately. Some shops refund when the parcel is picked up, others after inspecting it.

## A refund is its own event

Never edit the original payment. ==Add a new record that points back to it==, with amount, reason and time. You can then answer "what happened?" months later.

Make sure the total refunded can never exceed the amount captured, even if two support agents click at once. A database constraint or a lock protects you better than a polite check in the interface.

## Partial refunds

With discounts, work out each item's share of what was actually paid. If a coupon needed a minimum order, decide in advance what happens when a return drops the order below it, and show the rule to the customer.

## Retries

Network calls fail. Send an **idempotency key** with each refund request so repeating it does not pay twice.

## Timing and trust

Refunds can take several working days to appear, depending on the method. Say so plainly, and give a reference number the customer can quote to their bank. ==Silence after a return is what makes people angry==.

## Chargebacks

If a customer disputes a payment with their bank, the money may be pulled back while you answer with proof such as delivery confirmation. Do not also refund separately without checking, or you pay twice.

## Abuse

Watch for patterns like repeated "item not received" claims. Flag them for review by a person, and be careful not to punish honest customers for bad luck.
