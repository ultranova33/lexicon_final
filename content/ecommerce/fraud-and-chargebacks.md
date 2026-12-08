---
{
 "title": "When money is taken back",
 "topic": "Fraud and chargebacks",
 "slug": "fraud-and-chargebacks",
 "track": "ecommerce",
 "order": 12,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "The parcel was delivered, then the payment vanished from your account as a seller. How?",
 "byte": "In a card chargeback, the seller can lose both the goods and the money.",
 "teaser": "Next stop: digital wallets and UPI.",
 "explain": "how chargebacks work and how fraud is screened",
 "sources": [
  {
   "title": "Wikipedia: Chargeback",
   "url": "https://en.wikipedia.org/wiki/Chargeback"
  },
  {
   "title": "Stripe: How we built Radar",
   "url": "https://stripe.dev/blog/how-we-built-it-stripe-radar"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Chargeback",
   "def": "A payment reversed through the cardholder's bank."
  }
 ],
 "quiz": [
  {
   "q": "A refund differs from a chargeback because a refund is",
   "options": [
    "Forced by a card network",
    "Started by the merchant",
    "Always illegal"
   ],
   "answer": 1,
   "why": "Chargebacks come through the customer's bank."
  },
  {
   "q": "Useful evidence in a dispute includes",
   "options": [
    "Delivery proof and order records",
    "Nothing",
    "The seller's opinion alone"
   ],
   "answer": 0,
   "why": "Records show what happened."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A fraud rule blocks every order over 5,000 rupees. What is the main downside?",
    "options": [
     "It is too cheap",
     "It catches nothing at all",
     "It blocks many honest customers"
    ],
    "answer": 2,
    "why": "Crude rules create false positives."
   }
  }
 ],
 "checked": false
}
---

A **chargeback** is when a cardholder disputes a payment with their bank and the bank pulls the money back.

## Think of a referee review

A player appeals, the money is held, both sides show evidence and someone decides. The seller can win, but only with proof.

## Why they happen

Stolen cards, a parcel that never arrived, an item very different from the listing, a charge the customer does not recognise, or someone who received the goods and claims otherwise, often called **friendly fraud**.

## The flow

1. The customer disputes with their bank.
2. The amount is debited from the merchant.
3. The merchant accepts or sends evidence before a deadline.
4. A decision is made, usually with a fee involved.

## Screening for fraud

Signals include many attempts in a short time, mismatched locations, new accounts with large orders, and one device using many cards. Systems combine **rules** with **machine learning** scores, then approve, block or ask for extra verification such as an OTP.

{{predict}}

## The trade

Too strict and you lose real sales. Too loose and you pay for fraud. This is ==precision against recall== from machine learning, with money attached.

## Try it

Make a spreadsheet of 20 imaginary orders with a few signals. Write three rules, then count the frauds caught and honest buyers blocked. Change a threshold and watch both numbers move.

## A real system

In a 2023 post, Stripe said its Radar product weighs more than a thousand characteristics of a payment and decides in about 100 milliseconds whether to allow it, block it or ask for extra checks. It put fraud at roughly one payment in a thousand, which is why plain accuracy would tell you very little.

## Good practice

Use a clear name on card statements so customers recognise the charge. Keep delivery proof, logs and consent records. Make refunds easy, because ==a quick refund is cheaper than a dispute==. Monitor your chargeback rate, since card networks act against merchants whose rate stays high. And never collect more personal data for fraud checks than you can justify and protect.
