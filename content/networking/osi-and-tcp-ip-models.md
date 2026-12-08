---
{
 "title": "The internet in layers",
 "topic": "OSI and TCP/IP models",
 "slug": "osi-and-tcp-ip-models",
 "track": "networking",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your message crosses cables, radio and a dozen machines. Who is in charge of what?",
 "byte": "The seven layer OSI model is mostly a way to talk. The internet actually runs on TCP/IP.",
 "teaser": "Next stop: IP addresses and how networks are carved up.",
 "explain": "what each network layer is responsible for",
 "sources": [
  {
   "title": "IETF RFC 1122: Requirements for Internet hosts",
   "url": "https://datatracker.ietf.org/doc/html/rfc1122"
  },
  {
   "title": "GeeksforGeeks: OSI model",
   "url": "https://www.geeksforgeeks.org/computer-networks/open-systems-interconnection-model-osi/"
  },
  {
   "title": "GeeksforGeeks: TCP/IP model",
   "url": "https://www.geeksforgeeks.org/computer-networks/tcp-ip-model/"
  },
  {
   "title": "GeeksforGeeks: OSI vs TCP/IP",
   "url": "https://www.geeksforgeeks.org/computer-networks/difference-between-osi-model-and-tcp-ip-model/"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Encapsulation",
   "def": "Wrapping data in a new header at each layer on the way down."
  }
 ],
 "quiz": [
  {
   "q": "Which layer is responsible for getting packets between different networks?",
   "options": [
    "The physical layer",
    "The internet (network) layer",
    "The application layer"
   ],
   "answer": 1,
   "why": "IP lives here."
  },
  {
   "q": "As data goes down the layers on the sender, each layer",
   "options": [
    "Removes the data",
    "Changes the language",
    "Adds its own header"
   ],
   "answer": 2,
   "why": "The receiver peels them off in reverse."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your wifi is replaced with a cable. Must your browser's HTTP code change?",
    "options": [
     "Only on weekends",
     "No",
     "Yes, completely"
    ],
    "answer": 1,
    "why": "Lower layers can be swapped without the upper ones noticing."
   }
  }
 ],
 "checked": false
}
---

Sending "hi" to a friend involves your app, your laptop, a router, undersea cables and their phone. Nobody could write that as one program. So networking is split into ==layers, each doing one job and trusting the one below==.

## Think of sending a parcel

You write a letter, put it in an envelope with an address, and a courier decides which trucks carry it. You never choose the road. Unlike a parcel, network data is usually chopped into many small pieces that travel separately.

## The two models

The **OSI model** has seven layers: physical, data link, network, transport, session, presentation and application. The **TCP/IP model**, which the internet follows, usually has four:

1. **Link:** moves frames across one local network, such as wifi or Ethernet.
2. **Internet:** IP addresses and routes packets across networks.
3. **Transport:** TCP or UDP deliver data to the right program using port numbers.
4. **Application:** HTTP, DNS, SMTP and the like.

{{predict}}

## Wrapping and unwrapping

On the way out, HTTP data gets a TCP header, then an IP header, then a link header. This is **encapsulation**. Routers on the path look mainly at the IP header, replace the link wrapping and forward it on. ==The receiver removes the headers in reverse order.==

## Try it

Install Wireshark, start capturing and load a website. Click one packet and expand the lines in the middle pane. You will see Ethernet, then IP, then TCP or UDP, then often TLS. Each line is a layer you just read about. If you cannot install it, `tracert google.com` on Windows or `traceroute` on Linux shows the routers your packets pass.

## Names worth knowing

Each layer calls its chunk of data something different: **segments** (TCP) or datagrams (UDP) at transport, **packets** at the internet layer, **frames** on the link, and bits on the wire. Each also has its own address: ==port numbers pick the program, IP addresses cross networks, MAC addresses work on the local link==.

Some books draw TCP/IP with five layers by splitting the link layer into data link and physical. Both versions appear in study material, so say which one you are using.

## Why it helps in real work

Layers give you a way to debug. Cable or wifi connected? That is the link. Can you ping an IP address? The internet layer works. Does the port answer? Transport is fine. Does the page return an error? Look at the application. ==Check from the bottom up== and you stop guessing. In interviews, mapping a real request onto the layers is worth far more than reciting seven names.
