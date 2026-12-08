---
{
 "title": "Why the newer web feels quicker",
 "topic": "HTTP/2, HTTP/3 and QUIC",
 "slug": "http-2-http-3-and-quic",
 "track": "networking",
 "order": 17,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A page needs a hundred files. Why should one slow file hold up the rest?",
 "byte": "HTTP/3 runs over QUIC, which is built on UDP rather than TCP.",
 "teaser": "Next stop: HTTP caching, the fastest request is the one never sent.",
 "explain": "what changed between HTTP/1.1, HTTP/2 and HTTP/3",
 "sources": [
  {
   "title": "Kokil: HTTP/2 vs HTTP/3 and QUIC",
   "url": "https://kokil.com.np/blog/http-2-vs-http-3-and-quic"
  },
  {
   "title": "A practical guide to HTTP versions",
   "url": "https://medium.com/@pandey101299/http-1-1-vs-http-2-vs-http-3-a-practical-guide-with-real-examples-25b1cd5ff9c7"
  }
 ],
 "glossary": [
  {
   "term": "Multiplexing",
   "def": "Carrying many requests over one connection at once."
  },
  {
   "term": "QUIC",
   "def": "A transport protocol over UDP with encryption built in."
  }
 ],
 "quiz": [
  {
   "q": "What does HTTP/2 multiplexing allow?",
   "options": [
    "Many requests share one connection",
    "One request per connection",
    "Requests without a server"
   ],
   "answer": 0,
   "why": "Streams are interleaved on the same connection."
  },
  {
   "q": "Why does HTTP/3 avoid head of line blocking between streams?",
   "options": [
    "It never loses packets",
    "QUIC tracks loss per stream",
    "It sends one file at a time"
   ],
   "answer": 1,
   "why": "A gap in one stream does not stall the others."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "On HTTP/2, one TCP packet is lost. What happens to the other requests on that connection?",
    "options": [
     "They carry on unaffected",
     "They are cancelled",
     "They wait until it is resent"
    ],
    "answer": 2,
    "why": "TCP delivers bytes strictly in order, so everything behind the gap is held back."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

The meaning of HTTP has hardly changed: methods, headers and status codes work as before. What changed is ==how the messages travel==.

{{predict}}

## HTTP/1.1: one at a time

A connection carries one request and its reply before the next one starts. Browsers work around this by opening several connections per site, usually about six. Slow files make everything queue.

## HTTP/2: many lanes, one road

HTTP/2 splits messages into small frames and interleaves many **streams** over a single TCP connection. It also compresses headers, which repeat a lot between requests.

There is a catch underneath. TCP promises bytes in order. If one packet goes missing, every stream waits for it, even those whose data already arrived. This is **head of line blocking**.

## HTTP/3: a different road

HTTP/3 replaces TCP with **QUIC**, which runs over UDP and handles reliability itself.

- ==Loss on one stream no longer stalls the others==.
- The connection and encryption handshakes are combined, so setup takes fewer round trips.
- A connection can survive your phone moving from Wi-Fi to mobile data.

## Do you need to change your code?

Usually not. Your server, CDN or hosting platform negotiates the version with the browser. Open developer tools, add the Protocol column in the Network tab and look for `h2` or `h3`.

## A way to picture it

HTTP/1.1 is several narrow lanes where each car waits for the one ahead. HTTP/2 is one wide road where a single breakdown still stops everyone, because TCP insists on order. HTTP/3 gives each stream its own lane markings, so traffic flows around the stalled one.

## The honest picture

HTTP/3 helps most on lossy or high delay links, such as mobile networks. On a fast wired connection you may barely notice. Some corporate networks block UDP, so clients fall back to HTTP/2.

Old tricks like gluing every script into one giant file matter much less now. ==Sending less data still beats sending it cleverly==.
