---
{
 "title": "That red CORS error, explained",
 "topic": "CORS and the same-origin policy",
 "slug": "cors-and-the-same-origin-policy",
 "track": "networking",
 "order": 20,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The API works in Postman. In the browser it fails. Same request, so why?",
 "byte": "CORS is enforced by the browser, so other tools never complain.",
 "teaser": "Next stop: REST, the most common way to shape an API.",
 "explain": "why browsers block cross-origin requests and how a server allows them",
 "sources": [
  {
   "title": "Soulstack: cookies, sessions and tokens",
   "url": "https://soulstack.co.uk/blog/cookies-sessions-and-tokens-explained"
  }
 ],
 "glossary": [
  {
   "term": "Origin",
   "def": "The combination of scheme, host and port."
  },
  {
   "term": "Preflight",
   "def": "An OPTIONS request the browser sends first to ask permission."
  }
 ],
 "quiz": [
  {
   "q": "Where is a CORS error fixed properly?",
   "options": [
    "On the server being called, with response headers",
    "By restarting the browser",
    "In the page's CSS"
   ],
   "answer": 0,
   "why": "The server must state which origins may read its responses."
  },
  {
   "q": "What triggers a preflight request?",
   "options": [
    "Every image on a page",
    "A method or header beyond the simple ones",
    "Any request to the same origin"
   ],
   "answer": 1,
   "why": "For example a PUT, or a custom Authorization header."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your page is on http://localhost:3000 and calls http://localhost:5000. Same origin?",
    "options": [
     "Yes, same host",
     "Only on weekends",
     "No, the port differs"
    ],
    "answer": 2,
    "why": "Origin includes the port."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Imagine you are logged into your bank in one tab and open a shady site in another. Without protection, that site's script could call your bank with your cookies and read the answer. The **same-origin policy** stops the reading part.

{{predict}}

## What counts as an origin

Scheme, host and port together. `https://shop.com` and `https://api.shop.com` are different origins, and so are two ports on localhost.

## CORS is the permission slip

**Cross-Origin Resource Sharing** lets a server say who else may read its responses:

```
Access-Control-Allow-Origin: https://shop.com
```

==The browser enforces CORS, and the server being called grants it==. Your frontend cannot grant permission to itself.

## The preflight

For requests that could change data or use custom headers, the browser first sends an `OPTIONS` request asking if the method and headers are allowed. If the server ignores it or answers wrongly, the real request is never sent. Many mysterious failures are an `OPTIONS` route that was never handled.

## Sending cookies

To include cookies across origins, the client must opt in, and the server must reply with `Access-Control-Allow-Credentials: true` and name the exact origin. The wildcard `*` is not allowed with credentials.

## What CORS is not

It is not a firewall. `curl` and Postman are not browsers, so they ignore it. ==CORS never replaces authentication and authorisation on your server==.

## Why images and forms behave differently

Pages have always been able to show images or submit forms to other sites. CORS mainly controls whether a script may read the response. So a request can reach the server and even change data while the script sees only an error, which is why state changing endpoints need their own protection.

## Fixing it calmly

1. Read the whole console message; it names the missing header.
2. Check the Network tab for the `OPTIONS` call.
3. Allow the specific origins you trust, not everything.

In development, a proxy that serves the page and API from one origin avoids the issue altogether.
