---
{
 "title": "Four ways to hear the news",
 "topic": "Polling, server-sent events and webhooks",
 "slug": "polling-server-sent-events-and-webhooks",
 "track": "networking",
 "order": 24,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your payment is processing. How does the page find out that it finished?",
 "byte": "A webhook is a server calling your server when something happens.",
 "teaser": "Next stop: OAuth, signing in without handing over your password.",
 "explain": "how to choose between polling, server-sent events and webhooks",
 "sources": [
  {
   "title": "MDN: using server-sent events",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events"
  }
 ],
 "glossary": [
  {
   "term": "Polling",
   "def": "Asking repeatedly whether anything changed."
  },
  {
   "term": "Webhook",
   "def": "An HTTP request sent to your URL when an event occurs."
  }
 ],
 "quiz": [
  {
   "q": "Which sends a one way stream of updates from server to browser over HTTP?",
   "options": [
    "DNS",
    "Server-sent events",
    "FTP"
   ],
   "answer": 1,
   "why": "The browser keeps one response open and reads events from it."
  },
  {
   "q": "What is the main cost of frequent polling?",
   "options": [
    "It cannot work at all",
    "It requires a special cable",
    "Many requests that find nothing new"
   ],
   "answer": 2,
   "why": "Most answers are \"no change\"."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A payment provider's webhook reaches your server twice for one payment. What should your code do?",
    "options": [
     "Process it once and ignore the repeat",
     "Ship two orders",
     "Crash"
    ],
    "answer": 0,
    "why": "Providers retry, so handlers must cope with duplicates."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

HTTP starts with the client asking. When the news is on the server, you need a way to get it across.

{{predict}}

## Polling

Ask every few seconds: "done yet?". Simple and works everywhere. Wasteful when little changes, and updates arrive late by up to one interval. **Long polling** holds the request open until there is news, then the client asks again.

## Server-sent events

The browser opens one request and the server keeps writing events into the response. Built in `EventSource` reconnects for you. ==Use it when updates flow one way, from server to browser==, such as progress bars, scores or a streaming chat reply.

## WebSockets

A two way channel that stays open. Right for chat and multiplayer games. You have to manage reconnection and scaling of many open connections.

## Webhooks

These are for server to server news. You give a payment or code hosting service a URL, and it sends a request there when something happens.

Treat that URL as public, because it is:

1. **Verify the signature** so strangers cannot fake events.
2. **Reply quickly** with success, then do slow work in a queue.
3. **Handle duplicates and wrong order**. Store the event ID and skip ones already seen.

==A webhook is a delivery that may arrive late, twice or not at all==, so important flows also check the status with the provider's API now and then.

## Testing webhooks locally

A provider cannot reach your laptop directly. Tunnelling tools give you a temporary public address that forwards to localhost, and many providers have a button to resend a past event, which is ideal for checking that duplicates are handled.

## A quick guide

- Rarely changing status on a page: polling.
- Live one way updates: server-sent events.
- Two way and instant: WebSockets.
- Another company telling your backend: webhooks.

Start with the simplest that meets the need. A five second poll is often perfectly fine.
