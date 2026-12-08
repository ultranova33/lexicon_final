---
{
 "title": "Who is selling to whom",
 "topic": "B2B, B2C, C2C and D2C",
 "slug": "b2b-b2c-c2c-and-d2c",
 "track": "ecommerce",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Same checkout button, very different business. Who is on each side of it?",
 "byte": "A company can be several of these at once.",
 "teaser": "Next stop: marketplaces, subscriptions and dropshipping.",
 "explain": "how the buyer and seller shape an online business",
 "sources": [
  {
   "title": "Wikipedia: E-commerce",
   "url": "https://en.wikipedia.org/wiki/E-commerce"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Margin",
   "def": "What is left of the price after costs."
  }
 ],
 "quiz": [
  {
   "q": "Selling your old textbook to a junior through a listing site is",
   "options": [
    "C2C",
    "B2C",
    "B2B"
   ],
   "answer": 0,
   "why": "Both sides are individuals."
  },
  {
   "q": "D2C means a brand",
   "options": [
    "Sells only to other companies",
    "Does not sell",
    "Sells straight to buyers"
   ],
   "answer": 2,
   "why": "No retailer in the middle."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A college club bulk orders 500 printed T-shirts from a manufacturer's portal. This sale is",
    "options": [
     "D2C only",
     "C2C",
     "B2B"
    ],
    "answer": 2,
    "why": "One organisation buys from a business, in bulk."
   }
  }
 ],
 "checked": false
}
---

Before building a shop, ask who pays whom. The answer changes the software.

## Think of a vegetable market

A farmer selling to a hotel, a shop selling to you, two neighbours swapping, and a farm delivering to your door. Same tomatoes, four different relationships.

## The four

- **B2B:** business to business. Large orders, negotiated prices, invoices and credit terms.
- **B2C:** business to consumer. Many small orders, easy checkout, marketing matters.
- **C2C:** consumer to consumer. A platform connects individuals and earns from fees or ads.
- **D2C:** direct to consumer. A brand sells its own products from its own site.

{{predict}}

## What changes in the product

A B2B portal may need approval chains, tax invoices and prices that differ per customer. A B2C app needs speed, search and trust signals. A C2C platform's hard problems are ==trust between strangers==: ratings, verification and disputes. D2C brands ==own the customer relationship and the data==, but must bring the traffic themselves.

## Money flow

In B2C the seller charges the buyer. In C2C the platform often holds the payment until delivery is confirmed. In B2B, payment may arrive weeks after the goods, so the system tracks what is owed.

## Try it

Pick three apps you use and label each. Some will be mixed: a large marketplace can sell its own goods, host other businesses and serve office buyers. For each, write down who pays the platform and why.

## When you build one

Ask these first: Can one account buy for an organisation? Do prices depend on the buyer? Who is responsible if the item never arrives? ==Your data model follows from those answers.== Adding "company accounts with multiple buyers" to a shop built for single shoppers is a painful change, so spot it early. For a student project, choose one model and do it properly.
