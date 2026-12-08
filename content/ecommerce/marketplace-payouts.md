---
{
 "title": "Splitting one payment many ways",
 "topic": "Marketplace payouts",
 "slug": "marketplace-payouts",
 "track": "ecommerce",
 "order": 24,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "A buyer pays once for items from three sellers. Who gets what, and when?",
 "byte": "The platform keeps its commission and passes the rest on, often after a holding period.",
 "teaser": "Next stop: A/B testing.",
 "explain": "how marketplaces split money between sellers and the platform",
 "sources": [
  {
   "title": "Razorpay docs: Route",
   "url": "https://razorpay.com/docs/payments/route"
  }
 ],
 "glossary": [
  {
   "term": "Payout",
   "def": "Money sent from the platform side to a seller."
  },
  {
   "term": "Commission",
   "def": "The share the platform keeps."
  }
 ],
 "quiz": [
  {
   "q": "What should a split's parts add up to?",
   "options": [
    "Twice the amount",
    "The amount collected",
    "Any number"
   ],
   "answer": 1,
   "why": "Seller shares, fees and taxes must account for every rupee."
  },
  {
   "q": "Why not simply collect all money in your own account and transfer it manually?",
   "options": [
    "Transfers are impossible",
    "Sellers dislike being paid",
    "Handling others' money is regulated and error prone"
   ],
   "answer": 2,
   "why": "Licensed payment products exist for this."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A seller is paid in full on the day of purchase and the buyer returns the item a week later. What is the problem?",
    "options": [
     "The platform must recover money already sent",
     "Nothing, returns are free",
     "The buyer pays again"
    ],
    "answer": 0,
    "why": "That is why payouts are often held until the return window passes."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

In a single shop, money has one destination. A **marketplace** has many: each seller, the platform's commission, delivery charges and taxes.

{{predict}}

## Split payments

Payment providers offer products, such as Razorpay Route, that divide one customer payment among linked accounts. Holding and moving other people's money is regulated, so ==use a licensed provider rather than pooling funds yourself==.

## An example

A buyer pays 1,000. Seller A's items are 600, seller B's are 400, and the commission is 10 per cent:

```
seller A   540
seller B   360
platform   100
```

Taxes, gateway fees and discounts add more lines. Decide who bears each one and write it down.

## Timing

Platforms often release money only after delivery, or after the return window closes. This protects against returns and fraud. Show sellers a clear schedule: pending, available, paid.

## Reversals

A refund may require pulling back the seller's share. If it was already paid, record a negative balance and recover it from later payouts, within what your agreement allows.

## Keep the books

Record every split in a ledger. For each payment you should be able to show that money in equals money out plus what you still hold. Reconcile with the provider's reports.

## One order, several clocks

Seller A may ship today while seller B ships next week. Track delivery and release for each seller's part separately, so a slow parcel from one does not hold back money owed to the other. The buyer still sees a single payment, while your records hold several smaller stories.

## Failures

A payout can fail because of a wrong account number or a bank outage. Retry safely with an idempotency key, notify the seller and never mark it paid until the provider confirms.

==Sellers forgive a small commission far sooner than an unexplained number==, so give them a statement that adds up line by line.
