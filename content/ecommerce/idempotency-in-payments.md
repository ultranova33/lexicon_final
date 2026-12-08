---
{
 "title": "Pay once, even if you tap twice",
 "topic": "Idempotency in payments",
 "slug": "idempotency-in-payments",
 "track": "ecommerce",
 "order": 10,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Why doesn’t your payment get charged twice?",
 "byte": "The spinner froze and you tapped Pay again. One small ID decides whether you lose money.",
 "teaser": "Next stop: PCI DSS, and why apps should not keep your card number.",
 "explain": "why a retry does not charge you twice",
 "sources": [
  {
   "title": "Stripe API docs: Idempotent requests",
   "url": "https://docs.stripe.com/api/idempotent_requests"
  }
 ],
 "glossary": [
  {
   "term": "Idempotency key",
   "def": "A unique ID that lets a server spot a repeat of a request it has already handled."
  }
 ],
 "quiz": [
  {
   "q": "Who creates the idempotency key in Stripe’s design?",
   "options": [
    "The browser maker",
    "The client",
    "The bank"
   ],
   "answer": 1,
   "why": "The client creates it before the first try, so retries can reuse it."
  },
  {
   "q": "You reuse a key but change the amount. What does Stripe’s v1 API do?",
   "options": [
    "Returns an error",
    "Charges the new amount",
    "Ignores the key"
   ],
   "answer": 0,
   "why": "Different parameters under one key are treated as a mistake."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The server sees the same payment a second time. What should it do?",
    "options": [
     "Show a scary error",
     "Charge again, it was asked to",
     "Send back the first result"
    ],
    "answer": 2,
    "why": "Same key, same answer, one charge."
   }
  }
 ],
 "checked": false
}
---

You hit Pay. The spinner spins. Your network dies. Did the money go?

Your app has no idea. The server may have taken the payment and lost the connection on the way back. So the app does the sensible thing and asks again. Without a plan, you pay for your biryani twice.

## A cloakroom token

You hand over your bag and get token 42. Ask about token 42 as often as you like and there is still one bag. Unlike a cloakroom, here **you** choose the number before handing anything over.

{{predict}}

## How it works

1. Before sending, the app creates an **idempotency key**, often a random UUID.
2. It sends the key with the request.
3. A new key: the server does the work and saves the result against the key.
4. A known key: the server returns the saved result and does not charge again.
5. ==Every retry of this payment must reuse the same key.==

## The real thing: Stripe

Stripe's API accepts an `Idempotency-Key` header on POST requests. With a test mode secret key it looks like this:

```
curl https://api.stripe.com/v1/payment_intents   -u "$STRIPE_TEST_KEY:"   -H "Idempotency-Key: order-5531-6f1c2a9e"   -d amount=24900 -d currency=inr
```

In its v1 API, Stripe saves the status code and body of the first request once processing begins, errors included. Keys can be up to 255 characters, should not contain personal data, and may be removed once they are 24 hours old.

GET and DELETE do not need keys, because repeating them is already safe.

## At scale

Two retries can arrive at the same moment. Your server must ==claim the key in one atomic step==, for example with a unique constraint in the database, so only one of them does the work.

## Try it

In your next project, add a `request_id` column with a `UNIQUE` constraint to your orders table. Send the same request twice with Postman and check that only one row appears.

Also make one key per payment, not per attempt, or a retry looks like a brand new purchase.
