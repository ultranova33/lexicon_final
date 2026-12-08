---
{
 "title": "Money left, order missing",
 "topic": "Payment webhooks and reconciliation",
 "slug": "payment-webhooks-and-reconciliation",
 "track": "ecommerce",
 "order": 17,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The customer's bank shows a debit. Your database shows nothing. Who is right?",
 "byte": "Webhooks tell you quickly. Reconciliation tells you whether anything was missed.",
 "teaser": "Next stop: refunds and returns.",
 "explain": "how webhooks and reconciliation keep payments and orders in agreement",
 "sources": [
  {
   "title": "Stripe docs: webhooks",
   "url": "https://docs.stripe.com/webhooks"
  },
  {
   "title": "Razorpay docs: webhooks",
   "url": "https://razorpay.com/docs/webhooks/"
  }
 ],
 "glossary": [
  {
   "term": "Webhook",
   "def": "A request the provider sends to your server when something happens."
  },
  {
   "term": "Reconciliation",
   "def": "Comparing two records and resolving differences."
  }
 ],
 "quiz": [
  {
   "q": "Why verify a webhook's signature?",
   "options": [
    "So that nobody can fake a payment message",
    "To make it load faster",
    "To compress it"
   ],
   "answer": 0,
   "why": "Your webhook address can be called by anyone."
  },
  {
   "q": "The same webhook arrives twice. The handler should",
   "options": [
    "Ship twice",
    "Apply it only once",
    "Refund the customer"
   ],
   "answer": 1,
   "why": "Store event IDs and skip those already processed."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your server is down for ten minutes while payments succeed. What protects you?",
    "options": [
     "Nothing can be done",
     "The browser remembers for you",
     "Retries and a later reconciliation job"
    ],
    "answer": 2,
    "why": "Providers usually retry, and comparing records catches the rest."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

The customer pays on the provider's side, and your system learns about it afterwards. Anything between can fail: the browser closes, the network drops, your server restarts.

{{predict}}

## Do not trust the redirect

The "thank you" page runs only if the customer's browser gets that far. Use it to show a message, not to decide that money arrived.

## Webhooks

The provider calls your server when a payment succeeds or fails. A careful handler:

1. Verifies the signature.
2. Checks whether this event ID was already handled.
3. Updates the order in one transaction.
4. Replies quickly, and queues slow work such as email.

Events can be late, repeated or out of order, so ==move the order forward only from a valid earlier state==. A late "pending" message must not overwrite "paid".

## Reconciliation

Even good webhooks get lost. A scheduled job asks the provider about orders still waiting, and compares the daily settlement report with your records.

Typical mismatches:

- Paid at the provider, pending with you: complete the order or refund.
- Paid with you, missing at the provider: investigate at once.
- Amounts differ: fees, partial refunds or a bug.

==Webhooks give speed, reconciliation gives certainty==.

## Make mismatches visible

Do not silently fix everything. Log each correction, and raise anything unusual to a person. A steady trickle of the same mismatch is usually a bug asking to be found.

## A story to remember

A customer pays, then their phone loses signal in a lift. No success page loads. The webhook arrives seconds later and marks the order paid, so the confirmation email still goes out. Had the webhook also failed, the nightly comparison would have found the payment by morning.

## Test the ugly paths

Providers offer test modes. Try closing the tab mid payment, sending the same event twice and keeping your server off while a payment completes. If the order still ends up right, you have built something trustworthy.
