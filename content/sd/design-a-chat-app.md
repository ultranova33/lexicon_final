---
{
 "title": "Design a chat app",
 "topic": "Design a chat app",
 "slug": "design-a-chat-app",
 "track": "sd",
 "order": 27,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Your message shows one tick. Where is it sitting right now?",
 "byte": "In chat, the hard part is not sending a message. It is the phone that is switched off.",
 "teaser": "Next stop: design video streaming and a news feed.",
 "explain": "how messages are delivered, stored and ordered",
 "sources": [
  {
   "title": "MDN: WebSocket API",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "WebSocket",
   "def": "A long lived connection where both sides can send at any time."
  }
 ],
 "quiz": [
  {
   "q": "Why not poll every second?",
   "options": [
    "It wastes requests and still lags",
    "It is illegal",
    "Phones cannot do it"
   ],
   "answer": 0,
   "why": "A persistent connection lets the server push."
  },
  {
   "q": "A retried send is deduplicated using",
   "options": [
    "The message colour",
    "The battery level",
    "A message ID made by the client"
   ],
   "answer": 2,
   "why": "The server ignores an ID it has seen."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The receiver is offline. What should the server do with the message?",
    "options": [
     "Drop it",
     "Store it and deliver later",
     "Send it to someone else"
    ],
    "answer": 1,
    "why": "Persist first, then deliver when they reconnect."
   }
  }
 ],
 "checked": false
}
---

## Requirements

One to one messaging, group chats, delivery and read marks, history. Messages must not be lost, should arrive in order within a chat, and should feel instant.

## The connection

Plain HTTP waits for the client to ask. A chat server must **push**, so clients usually hold a WebSocket open. Many chat servers each hold many connections.

## The path of a message

1. The sender's app creates a message ID and sends it.
2. The server saves it, then acknowledges: one tick.
3. It finds which server holds the receiver's connection, using a shared lookup, and forwards it.
4. The receiver's app confirms: two ticks.
5. If the receiver is offline, a push notification is sent and the message waits.

{{predict}}

## Storage and order

Store messages by chat ID with an increasing sequence number, and index on those two. The app asks for "everything after number 842" when it reconnects. ==Do not trust phone clocks for ordering.==

## Groups

For small groups, deliver a copy to each member. For very large ones, store once and let members fetch, because pushing to everyone for each message is costly.

## Try it

Build a two person chat with a WebSocket library. Close one tab, send a message, reopen it, and make the missing message appear using the last sequence number.

## Where candidates slip

Forwarding a message before saving it is the usual one. If the server dies in between, the sender may believe it arrived. ==Save first, then acknowledge, then deliver.==

## What strong answers add

Presence, the "online" dot, changes constantly, so keep it in memory with expiry rather than in the main database. End to end encryption means the server cannot read content, which affects search and backups. Phone networks drop often, so reconnecting with backoff and resending unconfirmed messages is part of the design, not an afterthought.
