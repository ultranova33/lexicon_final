---
{
 "title": "Paid does not mean the money arrived",
 "topic": "Authorise, capture and settle",
 "slug": "authorise-capture-and-settle",
 "track": "ecommerce",
 "order": 16,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your phone says payment successful. The shop will get the money later. Why?",
 "byte": "A card payment first reserves money, then captures it, then settles it.",
 "teaser": "Next stop: webhooks and reconciliation, when the two sides disagree.",
 "explain": "the difference between authorisation, capture and settlement",
 "sources": [
  {
   "title": "Stripe docs: placing a hold on a payment method",
   "url": "https://docs.stripe.com/payments/place-a-hold-on-a-payment-method"
  }
 ],
 "glossary": [
  {
   "term": "Authorisation",
   "def": "The bank approves and reserves an amount."
  },
  {
   "term": "Settlement",
   "def": "Money actually moving to the merchant's account."
  }
 ],
 "quiz": [
  {
   "q": "What does capture do?",
   "options": [
    "Takes a photo of the card",
    "Cancels the order",
    "Asks for the reserved money to be collected"
   ],
   "answer": 2,
   "why": "Authorisation reserves, capture claims."
  },
  {
   "q": "Why might a shop capture only at dispatch?",
   "options": [
    "To avoid charging for goods it cannot send",
    "To make payments slower",
    "Because cards cannot be charged earlier"
   ],
   "answer": 0,
   "why": "If an item is out of stock, the hold can simply be released."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A hotel places a hold on your card and never captures it. What usually happens?",
    "options": [
     "The hotel receives it anyway",
     "The hold expires and the money is freed",
     "Your account is closed"
    ],
    "answer": 1,
    "why": "An authorisation is a reservation with a limited life."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

When you pay by card, one tap hides several steps carried out by several organisations: the shop, a payment gateway, the card network and the two banks.

{{predict}}

## Authorise

The shop asks your bank: may we charge this much? The bank checks the card, the balance and the risk, then approves or declines. If approved, the amount is **held**. It is no longer yours to spend, but it has not gone to the shop.

## Capture

The shop then says: collect it. Many online shops capture immediately. Others wait until the parcel leaves, or capture less than the hold if one item is missing. ==Authorisation reserves money, capture claims it==.

An uncaptured hold expires after a limited period that depends on the method and the bank.

## Settle

Captured payments are gathered and the money moves to the merchant, usually after a delay of one or more working days and minus fees. ==Success on screen and money in the bank are different events==.

## Not every method works this way

UPI and net banking payments typically debit the payer straight away, without a separate hold in the card sense. Settlement to the merchant can still come later.

## Model it as states

In your database an order's payment is not a yes or no. Something like:

```
created -> authorised -> captured -> settled
                    \-> failed or released
```

Record each change with its time and the provider's reference. Never jump to "paid" because the browser returned to a success page; a user can type that address by hand. Confirm with the provider from your server.

## Voids and refunds

Releasing a hold before capture is a **void**, and the money was never taken. Returning money after capture is a **refund**, which takes longer to reach the customer. Knowing which one applies helps support give honest answers.
