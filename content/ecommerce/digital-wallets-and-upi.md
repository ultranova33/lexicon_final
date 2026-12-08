---
{
 "title": "Paying with a scan",
 "topic": "Digital wallets and UPI",
 "slug": "digital-wallets-and-upi",
 "track": "ecommerce",
 "order": 13,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You scan a QR code and money moves between two banks in seconds. What just happened?",
 "byte": "A UPI app does not have to hold your money. It sends instructions to your bank.",
 "teaser": "Next stop: conversion funnels, SEO and SEM.",
 "explain": "how UPI differs from a prepaid wallet",
 "sources": [
  {
   "title": "Wikipedia: Unified Payments Interface",
   "url": "https://en.wikipedia.org/wiki/Unified_Payments_Interface"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Virtual payment address",
   "def": "An ID like name@bank used instead of account details."
  }
 ],
 "quiz": [
  {
   "q": "UPI is operated by",
   "options": [
    "NPCI",
    "Your phone maker",
    "A browser company"
   ],
   "answer": 0,
   "why": "The National Payments Corporation of India runs it."
  },
  {
   "q": "A prepaid wallet differs because",
   "options": [
    "Money is loaded into it first",
    "It cannot pay anyone",
    "It needs no phone"
   ],
   "answer": 0,
   "why": "You spend a stored balance."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You must enter your UPI PIN. When?",
    "options": [
     "To close an app",
     "To receive money",
     "To send money from your account"
    ],
    "answer": 2,
    "why": "Receiving never needs your PIN."
   }
  }
 ],
 "checked": false
}
---

Two things get called "wallet" and they work quite differently.

## Think of a metro card and a cheque

A metro card holds money you loaded. A cheque holds nothing: it tells your bank to pay. A **prepaid wallet** is the first, **UPI** is closer to the second, only instant.

## UPI

1. Your app is linked to your bank account through your mobile number.
2. You pick a payee by scanning a QR code or typing a **VPA**.
3. You enter your **UPI PIN**.
4. The request goes through **NPCI's** system to your bank, which debits, and the payee's bank credits.

==The app is the interface. Your money stays in your bank== until you send it.

{{predict}}

## Stored wallets and card wallets

Prepaid wallets keep a balance and follow Reserve Bank rules for prepaid instruments. Apps such as Apple Pay or Google Wallet can store **tokenised** cards, so the merchant does not get your real card number.

## Merchant side

A static QR holds the payee. A dynamic QR can include the amount and an order reference, which ==makes matching payments to orders reliable==.

## Try it

Point a plain QR reader (not a payment app) at a printed shop code and read the text. It usually begins with `upi://pay` followed by the payee address and name. Do not pay anything.

## Staying safe

==You never need a PIN or OTP to receive money.== If a screen asks for your PIN, money is about to leave your account, so read the amount and the name first. Do not install screen sharing apps because a stranger on the phone asks. If you build payments, confirm status from your provider's server side notification, never from a screenshot shown by the buyer, and treat "pending" as its own state.
