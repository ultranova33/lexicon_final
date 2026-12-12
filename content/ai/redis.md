---
{
 "title": "Redis",
 "topic": "Redis",
 "slug": "redis",
 "track": "ai",
 "order": 10,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "A website feels fast when it remembers things. How does Redis provide that memory?",
 "byte": "Redis is a very fast in memory database used for caching and real time features, sold as a service by Redis Ltd.",
 "teaser": "Pick another company from Explore.",
 "explain": "what Redis does and how it earns",
 "sources": [
  {
   "title": "Wikipedia: Redis",
   "url": "https://en.wikipedia.org/wiki/Redis"
  }
 ],
 "glossary": [
  {
   "term": "Cache",
   "def": "A fast store of recent data so it need not be fetched again."
  },
  {
   "term": "In memory",
   "def": "Data kept in RAM, which is much faster than disk."
  }
 ],
 "quiz": [
  {
   "q": "A cache helps by",
   "options": [
    "Printing",
    "Billing",
    "Avoiding repeated slow work"
   ],
   "answer": 2,
   "why": "It stores answers ready."
  },
  {
   "q": "Redis was created by",
   "options": [
    "Salvatore Sanfilippo",
    "Linus Torvalds",
    "Jeff Dean"
   ],
   "answer": 0,
   "why": "He built it in 2009."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Redis keeps data mostly in",
    "options": [
     "Paper",
     "Memory",
     "Tapes"
    ],
    "answer": 1,
    "why": "That makes it very fast."
   }
  }
 ],
 "checked": false,
 "sourced": false,
 "card": {
  "name": "Redis",
  "sector": "Database infrastructure",
  "does": "Fast in memory database and cloud service.",
  "facts": [
   [
    "Created",
    "2009"
   ],
   [
    "Offices",
    "Mountain View, Tel Aviv"
   ],
   [
    "Use",
    "Caching, real time"
   ]
  ],
  "country": "United States and Israel"
 }
}
---

Salvatore Sanfilippo created Redis in 2009. The company behind it, now called Redis, was earlier Redis Labs, and has offices in Mountain View and Tel Aviv.

{{predict}}

## What it does

- Stores data in ==memory==, so reads and writes take a tiny fraction of a millisecond.
- Used as a ==cache==, session store, leaderboard and message queue.
- Newer features include search and vectors for AI.

## How it earns

The core software is open, though its licence has changed more than once, which sparked debate and community forks. The company earns by selling Redis Cloud, enterprise software and support. Many other firms and cloud providers also offer Redis based services.

## Why it matters

Every second a page takes to load costs users. Caches take pressure off slower databases and keep apps quick. It shows the tension between open source projects and the companies that fund them.

## Questions worth asking

- Why is memory so much faster than disk?
- Should a company be able to change the licence of a popular project?

## Check it yourself

This is education, not advice. Figures change, so open the sources below before you rely on any number.
