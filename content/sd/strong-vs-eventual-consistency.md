---
{
 "title": "Everyone sees it now, or soon",
 "topic": "Strong vs eventual consistency",
 "slug": "strong-vs-eventual-consistency",
 "track": "sd",
 "order": 25,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "You changed your profile photo. Your friend still sees the old one. Bug?",
 "byte": "A like count can be a few seconds late. A bank balance check before payment cannot.",
 "teaser": "Next stop: design a URL shortener.",
 "explain": "when stale data is acceptable and when it is not",
 "sources": [
  {
   "title": "Wikipedia: Eventual consistency",
   "url": "https://en.wikipedia.org/wiki/Eventual_consistency"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Replica",
   "def": "A copy of data kept on another machine."
  }
 ],
 "quiz": [
  {
   "q": "Strong consistency means a read after a successful write",
   "options": [
    "Returns that write or a newer one",
    "May return anything",
    "Is always cached"
   ],
   "answer": 0,
   "why": "Everyone agrees on the latest value."
  },
  {
   "q": "Showing a user their own change right away is called",
   "options": [
    "Read your own writes",
    "Sharding",
    "Hashing"
   ],
   "answer": 0,
   "why": "Others may still lag briefly."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You write to the main database and read at once from a replica that lags by a second. What might you see?",
    "options": [
     "An error always",
     "The old value",
     "A future value"
    ],
    "answer": 1,
    "why": "The copy has not received the change yet."
   }
  }
 ],
 "checked": false
}
---

Copies of data make systems faster and safer. They also raise a question: do all copies agree at every moment?

## Think of a notice

A notice pinned in one office is seen the same by everyone who visits. Photocopies sent to ten hostels arrive at different times. For a while, people disagree, and then they do not.

## The two ends

**Strong consistency:** ==once a write succeeds, later reads see it==. It needs coordination, which adds delay.

**Eventual consistency:** copies may differ for a while and converge if writes stop. It is faster and keeps working through more failures.

There are useful steps between, such as read your own writes.

{{predict}}

## The CAP idea

When the network splits and copies cannot talk, a system must choose: refuse some requests to stay consistent, or keep answering and risk disagreement. CAP is about that moment, not a permanent pick of two from three. Even without failures there is a trade between speed and freshness.

## Choose per feature

- Wallet balance, last seat, unique username: strong.
- Like counts, view counts, feeds, search results: eventual is usually fine.

## Try it

Run PostgreSQL with one streaming replica using Docker, or simulate it: write to one dictionary and copy to another after a delay. Read from the copy immediately and watch the old value appear.

## In a real system

Common fixes for lag: read from the main database just after a user writes, or have the client remember what it changed. When two copies accept conflicting writes, you need a rule, and "latest timestamp wins" can silently lose data because machine clocks differ. In a design round, say ==which data in your system must be exact and why==. That is more useful than naming the theorem.
