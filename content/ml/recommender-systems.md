---
{
 "title": "Why it knows what you might like",
 "topic": "Recommender systems",
 "slug": "recommender-systems",
 "track": "ml",
 "order": 24,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You watched one cooking video. Now your whole feed is food. What happened?",
 "byte": "Recommenders learn from people with similar tastes, and from the items themselves.",
 "teaser": "Next stop: anomaly detection.",
 "explain": "how collaborative and content based recommendations work",
 "sources": [
  {
   "title": "Machine Learning Mastery: building recommender systems",
   "url": "https://machinelearningmastery.com/practical-guide-building-recommender-systems/"
  }
 ],
 "glossary": [
  {
   "term": "Collaborative filtering",
   "def": "Recommending from the behaviour of many users."
  },
  {
   "term": "Cold start",
   "def": "Having too little data about a new user or item."
  }
 ],
 "quiz": [
  {
   "q": "Collaborative filtering mainly uses",
   "options": [
    "The colour of the website",
    "Patterns in what many users did",
    "The server's temperature"
   ],
   "answer": 1,
   "why": "People who agreed before tend to agree again."
  },
  {
   "q": "What is a risk of recommending only what was clicked before?",
   "options": [
    "Too much variety",
    "No clicks are possible",
    "A narrowing loop that hides other things"
   ],
   "answer": 2,
   "why": "The system only learns about what it shows."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A film was added an hour ago and nobody has watched it. Which approach can still recommend it?",
    "options": [
     "Content based, using its description",
     "Pure collaborative filtering",
     "Neither can ever"
    ],
    "answer": 0,
    "why": "There is no behaviour yet, only its attributes."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A shop has millions of items and a small screen. A **recommender** decides which few to show you.

{{predict}}

## Content based

Describe items by their attributes, such as genre, brand or words, and suggest ones similar to what you liked. It works for brand new items, but tends to offer more of the same.

## Collaborative filtering

Ignore what items are and look at behaviour. If you and others liked many of the same things, what they liked next is a good guess for you.

**Matrix factorisation** gives each user and each item a short vector of numbers, learned so that their dot product predicts interest. ==Similar tastes end up as nearby vectors, without anyone naming the tastes==.

## Two stages

Large systems usually:

1. **Retrieve** a few hundred candidates cheaply.
2. **Rank** them with a richer model using context such as time and device.

Then rules remove items already bought or out of stock, and add some variety.

## Cold start

New users and new items have no history. Start with popular choices, ask a few preferences, or use item attributes until behaviour arrives.

## Signals are noisy

A click is not love. Someone may click from curiosity, or buy a gift for another person. Watch time, returns and "not interested" tell more.

## Feedback loops

The system only gets reactions to what it shows, so it can talk itself into a narrow view. Showing a small number of fresh or unexpected items, called **exploration**, helps it keep learning.

## Measure what matters

Offline accuracy on old data is a first filter. The real test is an online experiment. ==Optimising only for clicks can reward the loudest content rather than the most useful==, so pick measures that reflect whether people were glad afterwards.
