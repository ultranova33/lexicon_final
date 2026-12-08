---
{
 "title": "Charging next month without asking again",
 "topic": "Recurring payments and autopay",
 "slug": "recurring-payments-and-autopay",
 "track": "ecommerce",
 "order": 20,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You subscribed in March. In April money leaves on its own. Who allowed that?",
 "byte": "A mandate is your standing permission, and you must be able to cancel it.",
 "teaser": "Next stop: OTP and 3-D Secure.",
 "explain": "how recurring payment mandates work and fail",
 "sources": [
  {
   "title": "Reserve Bank of India: directions on e-mandates",
   "url": "https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13374"
  }
 ],
 "glossary": [
  {
   "term": "Mandate",
   "def": "Recorded permission to debit a customer repeatedly."
  },
  {
   "term": "Dunning",
   "def": "The process of retrying and reminding after a failed charge."
  }
 ],
 "quiz": [
  {
   "q": "What does a customer give when setting up autopay?",
   "options": [
    "A mandate with agreed limits",
    "Their ATM PIN to the shop",
    "Ownership of the account"
   ],
   "answer": 0,
   "why": "It states what may be debited and how often."
  },
  {
   "q": "Why should cancelling be easy?",
   "options": [
    "So the code runs faster",
    "Customers must stay in control of repeat debits",
    "It is never needed"
   ],
   "answer": 1,
   "why": "Hidden cancellation causes complaints and disputes."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A monthly charge fails because the account is short of money. What is a sensible response?",
    "options": [
     "Retry every second for ever",
     "Delete the account immediately",
     "Retry within limits and tell the customer"
    ],
    "answer": 2,
    "why": "Spaced retries and a clear message recover most subscriptions."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Subscriptions, loan instalments and monthly bills use **recurring payments**: you approve once, and later debits happen without you present.

{{predict}}

## The mandate

The approval is called a **mandate** (often e-mandate). It records who may debit, up to what amount, how often and until when. Setting it up involves extra authentication from the customer.

In India, the Reserve Bank sets rules for e-mandates, including registration, notification before a debit and the ability to cancel. Amount limits and details change from time to time, so ==read the current directions instead of copying a number from an old blog==.

## Each cycle

1. Work out what is due.
2. Notify the customer ahead of the debit, as the rules require.
3. Ask the provider to charge.
4. Record success or failure.

Above certain limits, an additional approval from the customer may be needed for the charge.

## When it fails

Cards expire, balances run short and banks have outages. **Dunning** is the polite follow up: retry a few times with gaps, send a clear message, offer another way to pay, and give a grace period before cutting access.

## Engineering traps

- A scheduler that runs twice must not charge twice. Key each charge by subscription and billing period.
- Dates are awkward: what is a month after 31 January? Decide and test it.
- Store the time zone you bill in.
- Changing a plan midway needs a rule for the part month.

## Test with a fake calendar

You cannot wait months to see renewals work. Let your code receive the current date as an input, then run a year of billing in a test in a few seconds, including failed charges, a plan change and a cancellation on the very last day of a period.

## Respect the customer

==Make cancelling as easy as subscribing==, show the next billing date and amount, and send a receipt every time. It is fair, and it also cuts disputes, which cost more than the lost subscription.
