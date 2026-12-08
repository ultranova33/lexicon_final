---
{
 "title": "The language of the web",
 "topic": "HTTP and HTTPS",
 "slug": "http-and-https",
 "track": "networking",
 "order": 10,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your browser forgets you after every request. So how are you still logged in?",
 "byte": "The S in HTTPS does not mean the site is honest. It means the connection is private.",
 "teaser": "Next stop: WebSockets.",
 "explain": "how requests, status codes and cookies work",
 "sources": [
  {
   "title": "MDN: An overview of HTTP",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
  },
  {
   "title": "IETF RFC 9110: HTTP semantics",
   "url": "https://datatracker.ietf.org/doc/html/rfc9110"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Stateless",
   "def": "Each request is handled on its own, with no memory of earlier ones."
  }
 ],
 "quiz": [
  {
   "q": "Which method should only read data?",
   "options": [
    "DELETE",
    "GET",
    "POST"
   ],
   "answer": 1,
   "why": "GET is defined as safe."
  },
  {
   "q": "HTTPS protects against someone on the network",
   "options": [
    "Writing a bad website",
    "Reading or altering the traffic",
    "Guessing weak passwords"
   ],
   "answer": 1,
   "why": "It encrypts and verifies the connection."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A request returns 404. What does that mean?",
    "options": [
     "The server crashed",
     "You are logged in",
     "The resource was not found"
    ],
    "answer": 2,
    "why": "4xx codes point to a problem with the request."
   }
  }
 ],
 "checked": false
}
---

Every page, image and API call on the web is a conversation in **HTTP**: a request goes out, a response comes back.

## Think of a counter service

You hand over a slip saying what you want. The clerk replies with a result and a note on how it went. Unlike a friendly clerk, HTTP remembers nothing about you from the last slip.

## A request and a response

```
GET /results?roll=42 HTTP/1.1
Host: example.edu

HTTP/1.1 200 OK
Content-Type: application/json
```

Methods say what you intend: **GET** reads, **POST** creates or submits, **PUT** replaces, **PATCH** changes part, **DELETE** removes.

Status codes say what happened: ==2xx success, 3xx redirect, 4xx the request was wrong, 5xx the server failed==. So 401 means not logged in, 403 means not allowed, 429 means too many requests.

{{predict}}

## Remembering you

HTTP is **stateless**. After login, the server sends a **cookie** holding a session ID or a signed token. The browser attaches it to later requests. Mark such cookies `Secure`, `HttpOnly` and with a sensible `SameSite` value, so scripts cannot read them and other sites cannot easily misuse them.

## HTTPS

HTTPS is HTTP inside a **TLS** connection. It ==encrypts the traffic, detects tampering and checks the server's certificate==.

## Try it

Open developer tools, go to Network, reload a page and click the first request. Read the status, request headers and response headers. Then run `curl -I https://example.com` to see only the headers.

## A mistake to avoid

Do not put secrets or personal details in a URL. Addresses end up in browser history, server logs and shared screenshots, even over HTTPS. Send them in the request body or a header instead.

## Building with it

Use codes honestly: do not return 200 with "error" in the body. Use `Cache-Control` headers so unchanged files are not downloaded again. Versions differ underneath: HTTP/2 sends many requests over one connection, and HTTP/3 does the same over QUIC. Your code mostly looks the same across all of them.
