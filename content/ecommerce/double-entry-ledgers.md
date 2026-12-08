---
{
 "title": "The accountant's trick programmers need",
 "topic": "Double-entry ledgers",
 "slug": "double-entry-ledgers",
 "track": "ecommerce",
 "order": 19,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "A wallet shows 500 rupees. Can you prove where every rupee came from?",
 "byte": "Every movement is written twice: money leaves one account and enters another.",
 "teaser": "Next stop: recurring payments and autopay.",
 "explain": "how a double-entry ledger records money safely",
 "sources": [
  {
   "title": "Modern Treasury: accounting for developers",
   "url": "https://www.moderntreasury.com/journal/accounting-for-developers-part-i"
  }
 ],
 "glossary": [
  {
   "term": "Ledger",
   "def": "An append only record of money movements."
  },
  {
   "term": "Entry",
   "def": "One side of a movement, a debit or a credit."
  }
 ],
 "quiz": [
  {
   "q": "In a double entry transaction, debits and credits must",
   "options": [
    "Never match",
    "Be stored in separate databases",
    "Add up to the same total"
   ],
   "answer": 2,
   "why": "Money moves, it does not appear or vanish."
  },
  {
   "q": "How should a mistake in a ledger be fixed?",
   "options": [
    "Add a correcting entry",
    "Delete the wrong row",
    "Edit the old amount"
   ],
   "answer": 0,
   "why": "Keeping history makes the correction visible."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You store only a balance column and update it. A bug adds 100 rupees. How easy is it to find why?",
    "options": [
     "Instant, the column says why",
     "Hard, because no history explains the number",
     "Impossible to have such a bug"
    ],
    "answer": 1,
    "why": "A lone number has no story."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

The tempting design is a `balance` column that you add to and subtract from. It works until the number looks wrong and nobody can say why.

{{predict}}

## Record movements, not totals

A **double-entry ledger** writes each transaction as at least two entries that balance. Paying a shop 500 from a wallet:

```
entry   account            amount
1       asha_wallet         -500
2       shop_payable        +500
```

The entries of a transaction sum to zero. ==Money always comes from somewhere and goes somewhere==.

Accountants use the words debit and credit with rules per account type. The signed form above carries the same idea and is easy to check in code.

## Balances are derived

A balance is the sum of an account's entries. For speed you may keep a cached total, but the entries remain the truth, and you can rebuild the total from them at any time.

## Rules that keep it honest

- **Append only**: never update or delete an entry.
- **Atomic**: write all entries of a transaction together or none.
- **Balanced**: reject any transaction that does not sum to zero.
- **Unique**: give each business event an ID so it cannot be posted twice.

To undo, post a reversing transaction. ==Corrections are new entries, never erasers==.

## Mind the numbers

Store money as whole units of the smallest denomination, such as paise, in an integer, or use an exact decimal type. Floating point numbers cannot represent many decimal fractions exactly, and tiny errors add up.

## Concurrency

Two payments may try to spend the same balance at once. Lock the account row or use a transaction level that prevents it, then check funds inside the same transaction that writes the entries.

## Where it pays off

Fees, refunds and payouts to several sellers are all just more entries. When finance asks a question, you have the answer written down.
