---
{
 "title": "Three messages before hello",
 "topic": "The TCP three way handshake",
 "slug": "the-tcp-three-way-handshake",
 "track": "networking",
 "order": 6,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Why does your browser exchange messages before asking for anything?",
 "byte": "A TCP connection costs one round trip before the first byte of your request leaves.",
 "teaser": "Next stop: how TCP controls speed.",
 "explain": "what SYN, SYN-ACK and ACK establish",
 "sources": [
  {
   "title": "IETF RFC 9293: Transmission Control Protocol",
   "url": "https://datatracker.ietf.org/doc/html/rfc9293"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Sequence number",
   "def": "A counter that lets TCP order bytes and spot gaps."
  }
 ],
 "quiz": [
  {
   "q": "The handshake mainly lets both sides",
   "options": [
    "Agree on starting sequence numbers and confirm both directions work",
    "Resolve a domain name",
    "Encrypt data"
   ],
   "answer": 0,
   "why": "Encryption is TLS, which comes after."
  },
  {
   "q": "The correct order is",
   "options": [
    "ACK, SYN, FIN",
    "SYN, FIN, ACK",
    "SYN, SYN-ACK, ACK"
   ],
   "answer": 2,
   "why": "Two sides, three messages."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A server gets a SYN and replies. The client never answers. What does the server hold?",
    "options": [
     "A half open connection for a while",
     "Nothing at all, ever",
     "A finished connection"
    ],
    "answer": 0,
    "why": "It keeps state until a timeout, which attackers can abuse."
   }
  }
 ],
 "checked": false
}
---

**TCP** promises that bytes arrive complete and in order. Before it can promise that, both sides must agree they are talking.

## Think of a phone call

"Can you hear me?" "Yes, can you hear me?" "Yes." Now you both know the line works in both directions. TCP does the same, and also agrees on where to start counting.

## The three steps

1. **SYN:** the client says it wants to connect and sends its starting sequence number.
2. **SYN-ACK:** the server acknowledges that number and sends its own.
3. **ACK:** the client acknowledges the server's number.

==After the third message, both sides can send data.== The starting numbers are chosen to be hard to guess, which makes it harder to inject fake data or confuse an old connection with a new one.

## What it costs

One round trip happens before any request. On a link with 200 milliseconds round trip, that is noticeable. HTTPS adds a TLS handshake on top. This is why browsers ==reuse connections== instead of opening a new one for every file.

{{predict}}

## Closing politely

Ending a connection uses **FIN** and **ACK** in each direction. A **RST** message ends it abruptly. The side that closes first usually waits in a state called TIME-WAIT, so that late packets do not disturb a new connection.

## Try it

Run `curl -v https://example.com` and notice the "Connected to" line before any request is sent. In Wireshark, filter with `tcp.flags.syn==1` and load a page to see SYN and SYN-ACK pairs. `netstat -an` lists connections and their states.

## Where attackers look

In a **SYN flood**, someone sends huge numbers of SYNs and never completes them, filling the server's table of half open connections. A defence called **SYN cookies** lets the server avoid storing state until the final ACK arrives. In your own code, connection pools to databases exist for the same reason browsers reuse connections: ==setting one up is not free==.
