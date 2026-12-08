---
{
 "title": "Keep copies close to people",
 "topic": "CDNs",
 "slug": "cdns",
 "track": "networking",
 "order": 15,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The server is in the US and you are in Coimbatore. Why does the video start so fast?",
 "byte": "Much of the web you load never travels back to the original server.",
 "teaser": "Last stop on this track. Try databases next.",
 "explain": "how a CDN caches content near users",
 "sources": [
  {
   "title": "MDN: CDN",
   "url": "https://developer.mozilla.org/en-US/docs/Glossary/CDN"
  },
  {
   "title": "MDN: HTTP caching",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Origin",
   "def": "The server that holds the original copy."
  }
 ],
 "quiz": [
  {
   "q": "A CDN edge server is",
   "options": [
    "A type of cable",
    "The main database",
    "A cache close to users"
   ],
   "answer": 2,
   "why": "It answers instead of the origin when it can."
  },
  {
   "q": "A reliable way to release new static files is",
   "options": [
    "Deleting the CDN",
    "Asking users to restart",
    "Putting a version or hash in the file name"
   ],
   "answer": 2,
   "why": "A new name is a new item with no stale copy."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You update logo.png but users still see the old one. Why?",
    "options": [
     "Caches still hold the old copy",
     "The internet is full",
     "Their screens are broken"
    ],
    "answer": 0,
    "why": "The cached copy has not expired."
   }
  }
 ],
 "checked": false
}
---

Light in fibre is fast but not instant, and a page needs many round trips. A **Content Delivery Network** shortens the distance.

## Think of newspaper agents

A newspaper is printed centrally, but you buy it at the corner shop. The shop holds copies nearby. Unlike yesterday's paper, a CDN copy has an explicit expiry you control.

## How it works

1. DNS or routing sends you to a nearby **edge location**.
2. If the edge has a fresh copy, it replies at once: a **cache hit**.
3. If not, it fetches from the **origin**, stores a copy and passes it on: a **miss**.
4. The next person nearby gets the stored copy.

## What decides freshness

Mostly HTTP headers from your server:

```
Cache-Control: public, max-age=31536000, immutable
```

Long lifetimes suit files whose names change when content changes, such as `app.3f9a1c.js`. For pages that change often, use a short lifetime or revalidation. You can also **purge** items from the CDN.

{{predict}}

## Beyond speed

A CDN ==takes load off your origin==, handles sudden crowds and absorbs some attacks. It can end TLS near the user, and some run small pieces of code at the edge.

## Try it

Open developer tools on a large site, click an image and read the response headers. Look for `cache-control`, `age` and headers like `x-cache` showing hit or miss. Reload and compare.

## The dangerous mistake

==Never let private pages be cached as public.== If a profile page is stored at the edge and shared, one user may see another's data. Mark personalised responses `private`, and use `no-store` for anything that must never be saved. When in doubt, cache images, scripts and styles first, which gives most of the benefit with little risk, and add page caching only when you understand exactly what varies between users.
