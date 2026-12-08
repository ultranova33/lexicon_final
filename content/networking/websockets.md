---
{
 "title": "A line that stays open",
 "topic": "WebSockets",
 "slug": "websockets",
 "track": "networking",
 "order": 11,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A cricket score updates by itself. Is your browser asking every second?",
 "byte": "A WebSocket begins life as an ordinary HTTP request that asks to be upgraded.",
 "teaser": "Next stop: SSH, SMTP and FTP.",
 "explain": "how a WebSocket connection is opened and used",
 "sources": [
  {
   "title": "MDN: WebSocket API",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
  },
  {
   "title": "IETF RFC 6455: The WebSocket protocol",
   "url": "https://datatracker.ietf.org/doc/html/rfc6455"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Push",
   "def": "The server sends data without being asked for it each time."
  }
 ],
 "quiz": [
  {
   "q": "Compared with polling every second, a WebSocket",
   "options": [
    "Cannot send from the client",
    "Avoids repeated requests and delivers sooner",
    "Uses a new connection per message"
   ],
   "answer": 1,
   "why": "One connection, both directions."
  },
  {
   "q": "Your server only needs to send updates one way. A simpler option is",
   "options": [
    "Server-sent events",
    "ARP",
    "FTP"
   ],
   "answer": 0,
   "why": "It streams from server to browser over plain HTTP."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Which status code does a server send to accept a WebSocket upgrade?",
    "options": [
     "404 Not Found",
     "101 Switching Protocols",
     "200 OK"
    ],
    "answer": 1,
    "why": "The same connection then speaks WebSocket."
   }
  }
 ],
 "checked": false
}
---

Normal HTTP waits for the client to ask. Chats, live scores and shared documents need the server to speak first.

## Think of a phone call

Polling is ringing a friend every minute to ask "any news?". A WebSocket is staying on the call, so either of you can talk. The cost: someone has to keep that line open.

## How it opens

1. The browser sends an HTTP request with `Upgrade: websocket`.
2. The server replies **101 Switching Protocols**.
3. The same TCP connection now carries small messages in both directions until either side closes it.

The address starts with `ws://` or, with encryption, `wss://`.

{{predict}}

## In the browser

```
const ws = new WebSocket("wss://example.com/chat");
ws.onopen = () => ws.send("hello");
ws.onmessage = e => console.log(e.data);
ws.onclose = () => console.log("closed");
```

## Other options

**Long polling** holds a request open until there is news. **Server-sent events** stream text from server to client only, and reconnect on their own. ==Choose WebSockets when both sides need to send often.==

## Try it

Open a live chat or trading site, go to developer tools, Network, and filter by WS. Click the connection and watch messages arrive. The Socket.IO and `ws` libraries let you build a small chat in an evening.

## When not to use one

If data changes every few minutes, a normal request on a timer is simpler to run and debug. Reach for a live connection when users would notice the delay, as in chat or a multiplayer game.

## What bites in production

Connections drop when a phone changes network, so ==reconnect with backoff== and ask for missed messages. Send periodic pings, since idle connections may be closed by proxies. Each open connection uses memory on a server, and with several servers a message may need to reach a user connected elsewhere, usually through a shared publish and subscribe system. Also check who the user is when the connection opens, and check permissions on messages afterwards, not just once.
