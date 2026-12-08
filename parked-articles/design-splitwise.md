---
{
 "title": "Design Splitwise",
 "topic": "Design Splitwise",
 "slug": "design-splitwise",
 "track": "lld",
 "order": 19,
 "level": 2,
 "category": "Case study",
 "minutes": 3,
 "hook": "Four friends, nine expenses. Who pays whom, with the fewest transfers?",
 "byte": "Storing money as a decimal float is a fast way to lose a paisa.",
 "teaser": "Next stop: system design, starting with requirements.",
 "explain": "how to track balances and settle debts",
 "sources": [
  {
   "title": "Martin Fowler: Money pattern",
   "url": "https://martinfowler.com/eaaCatalog/money.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Net balance",
   "def": "What you are owed minus what you owe."
  }
 ],
 "quiz": [
  {
   "q": "Money should usually be stored as",
   "options": [
    "Integers in the smallest unit",
    "Floating point",
    "Plain text"
   ],
   "answer": 0,
   "why": "Paise as integers avoid rounding errors."
  },
  {
   "q": "Equal, exact and percentage splits are a good fit for",
   "options": [
    "A singleton",
    "Three copies of the app",
    "A strategy interface"
   ],
   "answer": 2,
   "why": "One interface, three rules."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A owes B 100 and B owes C 100. What is the simplest settlement?",
    "options": [
     "A pays C 100",
     "C pays A 100",
     "Two payments of 100"
    ],
    "answer": 0,
    "why": "B's balance is zero, so B drops out."
   }
  }
 ],
 "checked": false
}
---

A group shares expenses. The app must say who owes what.

## Ask first

Groups or only pairs? Which split types? One currency? Do you need history and edits?

## The classes

`User`, `Group`, `Expense` with a payer and amount, and `Split` for each person's share.

```
interface SplitRule {
  Map<UserId, Long> shares(long paise, List<UserId> people);
}
```

`EqualSplit` must handle the leftover: 100 rupees among 3 cannot divide evenly, so give the extra paise to someone by a fixed rule. Shares must add up to the total.

## Balances

For each expense, the payer gains the total and each person loses their share. The sum of all balances is always zero, which makes a great test.

{{predict}}

## Fewer transfers

Take the person who owes most and the person owed most, settle the smaller amount, and repeat. This greedy method gives a short list. Finding the true minimum in every case is much harder, so say that.

## Try it

Write the balance calculation and a test that checks the total is zero after 50 random expenses.

## A worked example

Asha pays 900 for dinner, split equally with Ravi and Meena. Asha's balance rises by 900 and falls by her own 300, so she is up 600. Ravi and Meena are each down 300. The total is zero.

Next Ravi pays 300 for a cab, shared by all three. Ravi moves to minus 100, Meena to minus 400, and Asha to plus 500. Settling takes two payments: Meena pays Asha 400 and Ravi pays Asha 100. Walking through numbers like this in an interview catches sign mistakes early.

## What strong answers add

Keep expenses as the source of truth and treat balances as something you can recalculate. Edits should be recorded, not silently overwritten. Two people adding expenses at once must not lose an update, so add records in a transaction instead of overwriting one balance number.
