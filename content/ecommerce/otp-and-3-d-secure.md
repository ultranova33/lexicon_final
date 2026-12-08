---
{
 "title": "Why your bank interrupts the checkout",
 "topic": "OTP and 3-D Secure",
 "slug": "otp-and-3-d-secure",
 "track": "ecommerce",
 "order": 21,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You entered the card details. Now the bank wants one more proof. Why?",
 "byte": "Card details can be copied. A second factor shows the right person is paying.",
 "teaser": "Next stop: GST and e-invoices.",
 "explain": "how OTPs and 3-D Secure protect online card payments",
 "sources": [
  {
   "title": "EMVCo: 3-D Secure",
   "url": "https://www.emvco.com/emv-technologies/3-d-secure/"
  }
 ],
 "glossary": [
  {
   "term": "Two-factor authentication",
   "def": "Proving identity in two different ways."
  },
  {
   "term": "3-D Secure",
   "def": "A protocol that lets the card issuer check the buyer during an online payment."
  }
 ],
 "quiz": [
  {
   "q": "Who performs the check in 3-D Secure?",
   "options": [
    "The shop's delivery partner",
    "The bank that issued the card",
    "The browser maker"
   ],
   "answer": 1,
   "why": "The issuer knows the customer."
  },
  {
   "q": "What should you never do with an OTP?",
   "options": [
    "Type it into your bank's page",
    "Wait for it to expire",
    "Share it with anyone who calls or messages"
   ],
   "answer": 2,
   "why": "Genuine staff do not need it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A thief has your card number, expiry and CVV. The bank asks for a code sent to your phone. What happens?",
    "options": [
     "The thief is usually stopped",
     "The thief receives your code automatically",
     "The card details become useless for ever"
    ],
    "answer": 0,
    "why": "The code is a second thing the thief does not have."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A card number, expiry date and CVV are things that can be photographed, leaked or stolen. A payment needs better proof than knowing them.

{{predict}}

## Factors

Authentication factors come in kinds: something you **know** (a PIN or password), something you **have** (your phone or card) and something you **are** (a fingerprint). Using two different kinds is **two-factor authentication**.

## One time passwords

An **OTP** is a short code valid for one use and a few minutes. Receiving it shows you have the registered phone. SMS codes are familiar but can be attacked through SIM swapping or by tricking people into reading them out. Approval in a bank app with a fingerprint is another option.

## 3-D Secure

**3-D Secure** is the protocol that lets the card's issuing bank step into an online checkout. The shop passes details about the payment, and the issuer decides:

- low risk: approve quietly, or
- needs proof: challenge with a code or app approval.

==The bank that knows you does the checking, not the shop==. A successful check can also shift responsibility for certain fraud away from the merchant, under network rules.

Rules differ by country. In India the Reserve Bank requires additional authentication for most online card payments, with some exemptions, and the permitted methods are broader than SMS alone. Check the current directions before designing around them.

## For developers

- Use your payment provider's hosted flow, so card data and codes never touch your server.
- Expect people to abandon the step: keep the order pending and offer a retry.
- Handle slow or missing codes with a resend and a cooldown.
- Confirm the final result from your server.

==Never log an OTP==, and never ask for one in a support chat.

## The balance

Every extra step loses a few buyers. Skipping checks loses money to fraud. Good systems apply more friction where the risk is higher.
