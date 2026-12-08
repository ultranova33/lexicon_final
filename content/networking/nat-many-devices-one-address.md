---
{
 "title": "One address, a whole house",
 "topic": "NAT: many devices, one address",
 "slug": "nat-many-devices-one-address",
 "track": "networking",
 "order": 4,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your phone and laptop have the same public address. How do replies find the right one?",
 "byte": "Your home router keeps a little table of who asked for what.",
 "teaser": "Next stop: routing, how packets choose their path.",
 "explain": "how NAT maps private connections to a public address",
 "sources": [
  {
   "title": "IETF RFC 3022: Traditional NAT",
   "url": "https://datatracker.ietf.org/doc/html/rfc3022"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Port",
   "def": "A number that identifies one connection or program on a machine."
  }
 ],
 "quiz": [
  {
   "q": "NAT mainly saves",
   "options": [
    "Public IPv4 addresses",
    "Disk space",
    "Electricity"
   ],
   "answer": 0,
   "why": "Many private hosts share one."
  },
  {
   "q": "To let outsiders reach a server at home you can set up",
   "options": [
    "Port forwarding",
    "A longer password",
    "A new MAC address"
   ],
   "answer": 0,
   "why": "It creates a fixed mapping."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A stranger on the internet sends a new packet to your home's public address, with no mapping. What usually happens?",
    "options": [
     "It is dropped",
     "It reaches every device",
     "It reaches your phone"
    ],
    "answer": 0,
    "why": "The router has no entry saying where it should go."
   }
  }
 ],
 "checked": false
}
---

Your devices have private addresses like `192.168.1.5`, which mean nothing on the public internet. Yet they browse happily. **Network Address Translation** makes that work.

## Think of an office reception

The office has one public phone number. When you call out, reception notes which desk made the call, so the callback reaches you. The difference: NAT notes this using port numbers, automatically, for thousands of conversations.

## How it works

1. Your laptop sends a packet from `192.168.1.5`, port 51000.
2. The router rewrites the source to its public address and some free port.
3. It records the pair in a **translation table**.
4. The reply arrives at the public address and port.
5. The router looks it up, rewrites the destination and delivers it to your laptop.

Because ports are used to tell connections apart, this common form is often called **PAT**, port address translation. ==The table is what lets many devices share one address.==

{{predict}}

## Side effects

Incoming connections do not work by default, which is awkward for video calls and games. Apps use helpers: a **STUN** server tells a device what it looks like from outside, and a **TURN** server relays traffic when a direct path fails. Many mobile and broadband providers add a second layer of NAT of their own.

==NAT is not a firewall==, even though it blocks unsolicited traffic as a side effect. Real filtering rules are still needed.

## Try it

Run `ipconfig` to see your private address, then search "what is my IP" in a browser to see the public one. Ask a friend on the same wifi to do both. Private addresses differ, the public one matches.

## In real projects

A server on your laptop works at `localhost` but friends cannot reach it. Now you know why. Use port forwarding, deploy it somewhere with a public address, or use a tunnel tool. IPv6 has enough addresses that this translation is not needed for address saving, though firewalls remain.
