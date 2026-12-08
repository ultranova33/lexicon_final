---
{
 "title": "Reliable or quick",
 "topic": "TCP vs UDP",
 "slug": "tcp-vs-udp",
 "track": "networking",
 "order": 8,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "A lost frame in a video call is gone. Why not send it again?",
 "byte": "Modern web connections using HTTP/3 run on top of UDP, not TCP.",
 "teaser": "Next stop: DNS resolution.",
 "explain": "when to choose TCP and when UDP",
 "sources": [
  {
   "title": "IETF RFC 768: UDP",
   "url": "https://datatracker.ietf.org/doc/html/rfc768"
  },
  {
   "title": "IETF RFC 9000: QUIC",
   "url": "https://datatracker.ietf.org/doc/html/rfc9000"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Datagram",
   "def": "A single self contained message sent with no connection."
  }
 ],
 "quiz": [
  {
   "q": "Which guarantees ordered delivery by itself?",
   "options": [
    "TCP",
    "UDP",
    "Neither"
   ],
   "answer": 0,
   "why": "UDP makes no ordering promise."
  },
  {
   "q": "UDP is attractive for live audio because",
   "options": [
    "It never loses data",
    "Delay matters more than every packet",
    "It encrypts everything"
   ],
   "answer": 1,
   "why": "Waiting for resends would stall the call."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "In a live game, a position update from half a second ago is lost. What is usually best?",
    "options": [
     "Skip it and use the newest one",
     "Resend it and pause the game",
     "Close the game"
    ],
    "answer": 0,
    "why": "Old positions are useless once newer ones arrive."
   }
  }
 ],
 "checked": false
}
---

Both carry data between programs, using port numbers. They make very different promises.

## Think of post and shouting

A registered letter is tracked, confirmed and resent if lost. Shouting across a field is instant, and if the wind takes a word, you carry on. Neither is better. It depends on the message.

## TCP

- Sets up a connection first.
- Delivers bytes in order, resending what is lost.
- Controls speed to protect the receiver and the network.

Used for web pages, email, file transfer and databases, where ==every byte must arrive correctly==.

## UDP

- No connection. Just send a datagram.
- No resending, no ordering, no speed control.
- A tiny header.

Used for DNS lookups, voice and video calls, games, and streaming of live events, where ==late data is worse than missing data==.

{{predict}}

## One catch with TCP

If one packet is lost, TCP holds back everything behind it until the gap is filled. This is **head of line blocking**. **QUIC**, which HTTP/3 uses, is built on UDP and adds its own reliability and encryption, with independent streams, so a loss in one does not stall the others.

So "UDP is unreliable" means only that UDP itself promises nothing. ==An application can build exactly the reliability it needs on top.==

## Try it

Run `netstat -an` and spot lines marked TCP and UDP. Open your browser's developer tools, go to the Network tab, enable the Protocol column and look for `h3`. Those requests travelled over QUIC.

## Choosing in a design

Ask two questions. Does every piece of data matter? Does a delay hurt more than a gap? A payment needs the first, a live cursor in a shared editor mostly needs the second. Remember that some networks block UDP, so real time apps often keep a TCP fallback. Start with TCP or HTTP unless you can say what problem UDP solves for you.
