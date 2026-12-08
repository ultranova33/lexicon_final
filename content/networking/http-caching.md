---
{
 "title": "The fastest request is the one you skip",
 "topic": "HTTP caching",
 "slug": "http-caching",
 "track": "networking",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The logo has not changed in a year. Why download it again on every visit?",
 "byte": "A 304 reply says: what you already have is still good, so no body is sent.",
 "teaser": "Next stop: cookies, sessions and tokens, how a site remembers you.",
 "explain": "how browsers decide whether to reuse a saved response",
 "sources": [
  {
   "title": "Design Gurus: REST vs gRPC vs GraphQL",
   "url": "https://github.com/design-gurus/grokking-system-design/blob/main/cheat-sheets/rest-vs-grpc-vs-graphql.md"
  }
 ],
 "glossary": [
  {
   "term": "Cache-Control",
   "def": "A response header that says how a reply may be stored and reused."
  },
  {
   "term": "ETag",
   "def": "A label for one version of a file."
  }
 ],
 "quiz": [
  {
   "q": "What does a 304 Not Modified response contain?",
   "options": [
    "The full file again",
    "No body, use your saved copy",
    "A redirect to another site"
   ],
   "answer": 1,
   "why": "It saves the download while still checking freshness."
  },
  {
   "q": "Which header value forbids storing a sensitive page at all?",
   "options": [
    "no-cache",
    "max-age=600",
    "no-store"
   ],
   "answer": 2,
   "why": "no-cache allows storing but requires checking before reuse."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A file is served with max-age=31536000. You change it but keep the same name. What do returning visitors see?",
    "options": [
     "Often the old copy",
     "Always the new file",
     "An error page"
    ],
    "answer": 0,
    "why": "Their browser will not ask again until the saved copy expires."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Downloading the same thing twice wastes time and data. HTTP lets the server say how long a response stays fresh and how to check it afterwards.

{{predict}}

## Freshness

The server sends a `Cache-Control` header:

```
Cache-Control: public, max-age=3600
```

For an hour, the browser reuses its copy ==without contacting the server at all==.

Useful values:

- `max-age`: seconds the copy stays fresh.
- `private`: only the user's browser may store it, not shared caches such as a CDN.
- `no-cache`: you may store it, but check with the server before using it.
- `no-store`: do not keep it anywhere.

## Checking an old copy

When a copy expires, the browser can ask politely. The server had sent an `ETag`, and the browser sends it back in `If-None-Match`. If nothing changed, the reply is `304 Not Modified` with no body. `Last-Modified` works the same way using dates.

## The versioned filename trick

Long caching is great until you ship a fix. So build tools put a hash of the contents in the name, like `app.4f9c1a.js`. New contents mean a new name. ==Cache hashed files for a year, and keep the HTML that points to them short lived==.

## Common mistake

A page with someone's order history marked `public` can be stored by a shared cache and shown to another person. Anything personal should be `private` or `no-store`.

## A worked visit

On your first visit a browser downloads the page, a stylesheet and a logo. Next day it asks for the page again, learns it is unchanged through a 304, and takes the stylesheet and logo straight from disk. One small round trip replaces three downloads.

## See it yourself

Open developer tools, load a site twice and watch the Size column. Entries from memory or disk cache cost no network time at all. Then tick "Disable cache" and feel the difference.
