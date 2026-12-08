---
{
 "title": "How TCP knows when to slow down",
 "topic": "TCP flow and congestion control",
 "slug": "tcp-flow-and-congestion-control",
 "track": "networking",
 "order": 7,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Nobody tells your laptop how fast the network is. So how does it find out?",
 "byte": "A TCP connection starts cautiously and speeds up as long as things go well.",
 "teaser": "Next stop: TCP against UDP.",
 "explain": "the difference between flow control and congestion control",
 "sources": [
  {
   "title": "IETF RFC 5681: TCP congestion control",
   "url": "https://datatracker.ietf.org/doc/html/rfc5681"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Window",
   "def": "The amount of data that may be sent before an acknowledgement."
  }
 ],
 "quiz": [
  {
   "q": "Flow control protects",
   "options": [
    "The receiver",
    "The routers in the middle",
    "The DNS server"
   ],
   "answer": 0,
   "why": "It stops a fast sender overflowing the other end."
  },
  {
   "q": "Slow start grows the congestion window",
   "options": [
    "Roughly doubling each round trip",
    "Not at all",
    "By one byte per day"
   ],
   "answer": 0,
   "why": "It is slow only at the very beginning."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The receiver advertises a window of zero. What should the sender do?",
    "options": [
     "Pause and probe now and then",
     "Close the internet",
     "Send faster"
    ],
    "answer": 0,
    "why": "The receiver has no buffer space right now."
   }
  }
 ],
 "checked": false
}
---

Send too slowly and you waste the link. Send too fast and packets are dropped. TCP has to find the right speed without being told.

## Think of pouring water

You pour into a glass through a funnel. You must not overflow the glass, and you must not flood the funnel. The glass is the receiver and the funnel is the network. The two limits are separate.

## Flow control

The receiver tells the sender how much buffer space it has left, called the **receive window**. ==Flow control stops a fast sender drowning a slow receiver.==

## Congestion control

The sender also keeps its own **congestion window**, its guess of what the network can take. It sends no more than the smaller of the two windows.

1. **Slow start:** begin small and roughly double each round trip.
2. **Congestion avoidance:** past a threshold, grow gently.
3. **On loss:** cut the window sharply, then climb again.

A few duplicate acknowledgements suggest one packet went missing, so TCP resends it quickly. A timeout is treated as more serious and sends the window back near the start.

{{predict}}

Newer algorithms differ. CUBIC is the common default on Linux, and BBR estimates bandwidth and delay instead of waiting for loss. ==The goal is the same: use the link without wrecking it.==

## Try it

Download a large file while watching your network graph in Task Manager. You will often see a ramp at the start. On Linux, `ss -ti` shows the congestion window and round trip time of live connections.

## Why developers should care

Many short connections never leave slow start, so they run well below the link's capacity. Reusing connections, sending less data and serving from a nearby location all help. And when your video call lags while someone uploads photos, you are watching ==queues fill up in the router==, often called bufferbloat.
