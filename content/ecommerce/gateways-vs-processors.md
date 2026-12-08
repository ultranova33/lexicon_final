---
{
 "title": "Who moves your money",
 "topic": "Gateways vs processors",
 "slug": "gateways-vs-processors",
 "track": "ecommerce",
 "order": 9,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "You tap Pay and a dozen parties get involved. Who does what?",
 "byte": "A card \"success\" is a promise to pay. The money itself usually arrives later.",
 "teaser": "Next stop: idempotency in payments.",
 "explain": "the roles of gateway, processor, acquirer and issuer",
 "sources": [
  {
   "title": "Wikipedia: Payment gateway",
   "url": "https://en.wikipedia.org/wiki/Payment_gateway"
  },
  {
   "title": "Wikipedia: Payment processor",
   "url": "https://en.wikipedia.org/wiki/Payment_processor"
  },
  {
   "title": "Razorpay: Gateway pricing and settlement",
   "url": "https://razorpay.com/blog/payment-gateway-pricing-by-business-category-india/"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Settlement",
   "def": "The actual transfer of funds to the seller."
  }
 ],
 "quiz": [
  {
   "q": "A payment gateway mainly",
   "options": [
    "Collects payment details securely and passes the request on",
    "Prints currency",
    "Lends money to buyers"
   ],
   "answer": 0,
   "why": "It is the front door of the flow."
  },
  {
   "q": "The merchant's bank is called the",
   "options": [
    "Acquirer",
    "Issuer",
    "Router"
   ],
   "answer": 0,
   "why": "It receives the funds for the seller."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Who decides whether a card has enough credit?",
    "options": [
     "The merchant",
     "The web browser",
     "The customer's issuing bank"
    ],
    "answer": 2,
    "why": "The issuer approves or declines."
   }
  }
 ],
 "checked": false
}
---

Accepting a card online involves a chain of parties. Knowing them makes failures much less mysterious.

## Think of sending a money order

You hand it to a counter, a sorting centre routes it, your bank checks your balance, and the other person's bank receives it.

## The cast

- **Customer** and **merchant:** buyer and seller.
- **Gateway:** securely takes the payment details and returns the result to the merchant.
- **Processor:** moves the transaction messages between banks and networks.
- **Card network:** such as Visa, Mastercard or RuPay.
- **Issuer:** the customer's bank.
- **Acquirer:** the merchant's bank.

Companies such as Razorpay or Stripe often ==bundle several roles== behind one API, so you see a single integration.

## The stages

1. **Authorisation:** the issuer approves and holds the amount.
2. **Capture:** the merchant claims it.
3. **Settlement:** money reaches the merchant later. Razorpay describes its standard cycle as T+1 or T+2, meaning one or two working days after the payment.

{{predict}}

UPI works differently: it moves money between bank accounts through the system run by NPCI, with the user approving by PIN in their app.

## Your integration

Your server creates an order, the user pays on the provider's secure screen, and the provider notifies your server by **webhook**. ==Verify the signature and confirm the amount== before marking anything paid.

## Try it

Create a test account with a payment provider, make a test payment with the sample cards they publish, and read each event in the dashboard.

## When it fails

A decline can come from the bank, the network or a fraud check, so show a helpful message and offer another method. A timeout is ==not a failure==: mark it pending and ask for the status. Keep your own record of every attempt and reconcile it with the provider's reports, because two systems that both handle money will occasionally disagree.
