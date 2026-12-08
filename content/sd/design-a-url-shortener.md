---
{
 "title": "Design a URL shortener",
 "topic": "Design a URL shortener",
 "slug": "design-a-url-shortener",
 "track": "sd",
 "order": 26,
 "level": 2,
 "category": "Case study",
 "minutes": 3,
 "hook": "Seven characters that lead anywhere. How do you never give out the same one twice?",
 "byte": "Seven letters and digits give over three trillion combinations.",
 "teaser": "Next stop: design a chat app.",
 "explain": "how to generate short codes and serve redirects quickly",
 "sources": [
  {
   "title": "MDN: HTTP redirections",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Base62",
   "def": "Writing numbers with 26 small letters, 26 capitals and 10 digits."
  }
 ],
 "quiz": [
  {
   "q": "Traffic in a shortener is mostly",
   "options": [
    "Writes",
    "Reads",
    "File uploads"
   ],
   "answer": 1,
   "why": "Each link is made once and opened many times."
  },
  {
   "q": "Base62 encoding of a unique ID gives",
   "options": [
    "Smaller web pages",
    "Short codes without collisions",
    "Encryption"
   ],
   "answer": 1,
   "why": "Different IDs make different codes."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You want click statistics. Which redirect status keeps browsers coming back to your server?",
    "options": [
     "301 permanent",
     "302 temporary",
     "200"
    ],
    "answer": 1,
    "why": "A permanent redirect may be cached, so later clicks skip you."
   }
  }
 ],
 "checked": false
}
---

A favourite first design question, because it is small yet touches storage, caching and scale.

## Requirements

Create a short link from a long one, and redirect when visited. Optional: custom names, expiry, click counts. Redirects must be fast and the service highly available.

## Estimate

Say 1 million new links a day and 100 million clicks. That is roughly 10 writes and 1,000 reads per second on average. ==Reads dominate.==

## Making the code

- **Counter plus base62:** each new link takes the next number. No collisions, but codes are guessable.
- **Random code:** harder to guess, but check for a clash, using a unique constraint.

To avoid one central counter being a bottleneck, each server can reserve a block of numbers.

## The data

```
links(code primary key, long_url, created_at, expires_at)
```

A key value lookup fits well, in a relational or a key value database.

{{predict}}

## Serving a redirect

Look in a cache such as Redis. On a miss, read the database and fill the cache. Reply with the redirect. ==Send the click event to a queue so counting does not slow the user down.==

## Try it

Run `curl -I` on any short link and read the status code and `Location` header. Then build your own with one table and one route in an evening.

## Where candidates slip

Hashing the long URL and cutting it to seven characters sounds neat, but different URLs can land on the same code. If you do it, you must detect the clash and try again. Another slip is adding sharding and five services for a load one database could handle. Show your estimate first, then add only what it justifies.

## What strong answers add

Short links are used to hide malicious sites, so check submitted URLs, rate limit creation and allow links to be disabled. Mention a popular link as a hot key, expiry cleanup in the background, and what happens when the cache restarts empty. Keep the first design simple and grow it when the interviewer pushes.
