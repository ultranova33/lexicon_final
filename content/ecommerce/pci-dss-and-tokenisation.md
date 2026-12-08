---
{
 "title": "Why apps should not hold your card",
 "topic": "PCI DSS and tokenisation",
 "slug": "pci-dss-and-tokenisation",
 "track": "ecommerce",
 "order": 11,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A shop shows \"card ending 4242\" and charges it again. Did they store your card?",
 "byte": "The safest card number in your database is the one that was never there.",
 "teaser": "Next stop: fraud and chargebacks.",
 "explain": "how tokenisation reduces card data risk",
 "sources": [
  {
   "title": "PCI Security Standards Council",
   "url": "https://www.pcisecuritystandards.org/"
  },
  {
   "title": "Wikipedia: Tokenization (data security)",
   "url": "https://en.wikipedia.org/wiki/Tokenization_(data_security)"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Token",
   "def": "A stand in value that is useless outside the system that issued it."
  }
 ],
 "quiz": [
  {
   "q": "PCI DSS applies to those who",
   "options": [
    "Write any software",
    "Store, process or transmit card data",
    "Only banks in one country"
   ],
   "answer": 1,
   "why": "It is an industry security standard."
  },
  {
   "q": "The CVV may be",
   "options": [
    "Not stored after authorisation",
    "Emailed to staff",
    "Stored in a log for convenience"
   ],
   "answer": 0,
   "why": "The standard forbids keeping it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A thief steals your database, which holds only payment tokens from your provider. Can they shop elsewhere with them?",
    "options": [
     "Yes, anywhere",
     "Generally not, the tokens are not card numbers",
     "Only in cash"
    ],
    "answer": 1,
    "why": "A token only works in its intended context."
   }
  }
 ],
 "checked": false
}
---

Card numbers are valuable to criminals, so the card industry sets rules for anyone who touches them.

## Think of a cloakroom token

The token gets your bag back at that counter. A stranger who finds it on the street cannot use it elsewhere.

## PCI DSS

The **Payment Card Industry Data Security Standard** sets requirements such as protecting stored data, encrypting it in transit, limiting access, logging and regular testing. It is a contractual industry standard, and the amount of work depends on ==how much card data you handle==.

## Tokenisation

The card details go straight from the user's device to the payment provider, usually through their hosted fields. The provider returns a **token**. Your database keeps the token and perhaps the last four digits.

{{predict}}

In India, the Reserve Bank requires that merchants and payment aggregators do not store actual card details, and saved cards work through tokenisation.

## Not the same as encryption

Encrypted data can be turned back with the key. A token has ==no mathematical way back== to the card: the link lives only in the provider's secure vault. (This is unrelated to tokenisation in language models.)

## Try it

On a test checkout, open the Network tab and see which domain receives the card fields. With hosted fields, it is the provider, not the shop.

## Where leaks happen

Often not in the main database but around it: a debug log that prints the whole request, a support screenshot, a test file with real data.

## Rules for your code

==Never log, email or screenshot card numbers.== Do not build your own card form that posts to your server. Never store the CVV. Keep secret API keys only on the server and out of version control. Using a hosted checkout does not remove every obligation, but it shrinks them enormously. It is also the right answer in a design interview.
