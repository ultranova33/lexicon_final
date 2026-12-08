---
{
 "title": "How a website remembers you",
 "topic": "Cookies, sessions and tokens",
 "slug": "cookies-sessions-and-tokens",
 "track": "networking",
 "order": 19,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "HTTP forgets you after every request. So why are you still logged in?",
 "byte": "A session stores the data on the server. A signed token carries it with you.",
 "teaser": "Next stop: CORS, the browser error every web developer meets.",
 "explain": "the difference between cookies, server sessions and tokens",
 "sources": [
  {
   "title": "Soulstack: cookies, sessions and tokens",
   "url": "https://soulstack.co.uk/blog/cookies-sessions-and-tokens-explained"
  }
 ],
 "glossary": [
  {
   "term": "Cookie",
   "def": "Small data the browser stores and sends back to the same site."
  },
  {
   "term": "JWT",
   "def": "A signed token carrying claims, readable by anyone who holds it."
  }
 ],
 "quiz": [
  {
   "q": "What does the HttpOnly flag on a cookie do?",
   "options": [
    "Makes it work only on http",
    "Deletes it after one use",
    "Hides it from page JavaScript"
   ],
   "answer": 2,
   "why": "This limits what an injected script can steal."
  },
  {
   "q": "Which is easier to revoke immediately?",
   "options": [
    "A server side session",
    "A self contained token",
    "Neither can ever be revoked"
   ],
   "answer": 0,
   "why": "Delete the session record and the next request fails."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You store a password inside a JWT payload. Who can read it?",
    "options": [
     "Only your server",
     "Anyone who gets the token",
     "Nobody, it is encrypted"
    ],
    "answer": 1,
    "why": "A standard signed token is encoded, not encrypted."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

HTTP is **stateless**: each request arrives with no memory of the last. To stay logged in, the browser has to send something that proves who you are, every time.

{{predict}}

## Cookies are the envelope

A **cookie** is a small value the server asks the browser to keep. The browser attaches it to later requests to that site. It is a delivery method, not a login system by itself.

## Option one: sessions

The server creates a record, "session abc123 belongs to Priya", and sends only the random ID in a cookie. On each request it looks the ID up.

- Easy to log someone out: delete the record.
- Needs a lookup and shared storage when you have several servers.

## Option two: signed tokens

A token such as a **JWT** contains the claims themselves, for example the user ID and expiry, plus a signature. Any server with the key can verify it without a lookup.

The catch: ==a signed token stays valid until it expires, even after you "log out"==, unless you keep a block list. So keep them short lived and pair them with a refresh token.

==Signed does not mean secret==. Anyone holding a JWT can decode and read it.

## Cookie flags that matter

```
Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax
```

- `HttpOnly`: scripts cannot read it.
- `Secure`: sent only over HTTPS.
- `SameSite`: limits sending it with requests started by other sites, which helps against cross site request forgery.

## Where to keep a token

Browser code often stores tokens in local storage because it is easy. Any script that runs on the page can then read them, including an injected one. An `HttpOnly` cookie keeps the value out of reach of scripts, though you then need to guard against forged requests.

## A sensible default

For a normal web app, a random session ID in a cookie with those three flags is simple and strong. Reach for tokens when separate services need to verify identity on their own, and never invent your own signing scheme.
