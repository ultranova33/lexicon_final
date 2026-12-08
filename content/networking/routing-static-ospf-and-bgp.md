---
{
 "title": "How packets pick a road",
 "topic": "Routing: static, OSPF and BGP",
 "slug": "routing-static-ospf-and-bgp",
 "track": "networking",
 "order": 5,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "One wrong announcement can make a giant website unreachable. How is that possible?",
 "byte": "The internet is many separate networks that trust each other's directions a lot.",
 "teaser": "Next stop: the TCP three way handshake.",
 "explain": "the difference between static routes, OSPF and BGP",
 "sources": [
  {
   "title": "IETF RFC 2328: OSPF version 2",
   "url": "https://datatracker.ietf.org/doc/html/rfc2328"
  },
  {
   "title": "IETF RFC 4271: BGP-4",
   "url": "https://datatracker.ietf.org/doc/html/rfc4271"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Autonomous system",
   "def": "A network under one organisation's routing control."
  }
 ],
 "quiz": [
  {
   "q": "OSPF is mainly used",
   "options": [
    "Inside a web page",
    "Inside one organisation",
    "Between all internet providers"
   ],
   "answer": 1,
   "why": "It is an interior routing protocol."
  },
  {
   "q": "BGP is used to",
   "options": [
    "Exchange routes between autonomous systems",
    "Encrypt traffic",
    "Assign MAC addresses"
   ],
   "answer": 0,
   "why": "It connects the networks that form the internet."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A routing table has both 10.0.0.0/8 and 10.1.2.0/24. Which route is used for 10.1.2.7?",
    "options": [
     "Neither",
     "The /24",
     "The /8"
    ],
    "answer": 1,
    "why": "The most specific, longest prefix wins."
   }
  }
 ],
 "checked": false
}
---

A packet from Chennai to a server in Europe passes through many routers. None of them knows the whole journey. Each one only decides the **next hop**.

## Think of road signs

At every junction, a sign points you towards the city. You never need the full map. Unlike road signs, routers update their signs themselves when a road closes.

## The routing table

Each router holds entries like "for this address range, send it there". When several match, ==the longest, most specific prefix wins==. A default route catches everything else.

{{predict}}

## Three ways to fill the table

- **Static routing:** a person types the routes. Simple and predictable, but it does not adapt when a link fails.
- **OSPF:** routers inside one organisation share information about their links. Each builds a map and computes shortest paths using link costs.
- **BGP:** large networks, called **autonomous systems**, tell each other which address ranges they can reach. The choice depends heavily on business policy, not only on distance.

## When it breaks

Because BGP relies on what neighbours announce, a mistake can send traffic the wrong way or make addresses vanish. ==A service can be perfectly healthy and still unreachable== if the routes to it are withdrawn. Large outages have happened this way. A system called RPKI helps check that an announcement comes from a network allowed to make it.

## Try it

Run `route print` on Windows or `ip route` on Linux and find your default gateway. Then run `tracert` or `traceroute` to a faraway site. Watch the round trip time jump at some hop: that is often a long undersea or cross country link.

## For your design answers

Mention that traffic can be steered between regions, and that you cannot control every network on the way. That is why serious systems run in ==more than one location== and monitor reachability from outside, not only from inside their own servers.
