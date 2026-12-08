---
{
 "title": "Joining a network, step by step",
 "topic": "MAC, ARP and DHCP",
 "slug": "mac-arp-and-dhcp",
 "track": "networking",
 "order": 3,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You connect to the cafe wifi and it just works. Who gave you an address?",
 "byte": "Your laptop shouts to the whole local network just to find the router.",
 "teaser": "Next stop: NAT, how many devices share one public address.",
 "explain": "how DHCP assigns an address and ARP finds a neighbour",
 "sources": [
  {
   "title": "IETF RFC 2131: DHCP",
   "url": "https://datatracker.ietf.org/doc/html/rfc2131"
  },
  {
   "title": "IETF RFC 826: ARP",
   "url": "https://datatracker.ietf.org/doc/html/rfc826"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Lease",
   "def": "The limited time for which DHCP lends you an address."
  }
 ],
 "quiz": [
  {
   "q": "DHCP gives a new device",
   "options": [
    "A new MAC address",
    "A website",
    "An IP address and network settings"
   ],
   "answer": 2,
   "why": "Usually also the gateway and DNS server."
  },
  {
   "q": "A MAC address matters",
   "options": [
    "Across the whole internet end to end",
    "Only for email",
    "Within the local network"
   ],
   "answer": 2,
   "why": "Routers replace the link addressing at each hop."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your laptop knows the router's IP address but not its MAC address. What does it use?",
    "options": [
     "SMTP",
     "DNS",
     "ARP"
    ],
    "answer": 2,
    "why": "ARP asks the local network who has that IP."
   }
  }
 ],
 "checked": false
}
---

Before your device can load anything, it needs an identity on the local network and a way to find the way out.

## Think of a new hostel resident

The warden gives you a room number for the term. To hand a note to someone on your floor, you call out their room and they answer with who they are. A network does both, in milliseconds.

## Two kinds of address

A **MAC address** is attached to a network interface and used to deliver frames ==on the local network only==. An **IP address** is logical, depends on which network you are on, and is used to cross networks. Many phones now use a randomised MAC per wifi network for privacy.

## DHCP: getting an address

1. **Discover:** your device broadcasts "is there a DHCP server?"
2. **Offer:** a server offers an address.
3. **Request:** you ask for that one.
4. **Acknowledge:** the server confirms and sets a **lease** time.

You also learn the subnet mask, the default gateway and DNS servers.

## ARP: finding the neighbour

To send anything outside, your device sends it to the gateway. It knows the gateway's IP but needs its MAC. It broadcasts "who has 192.168.1.1?" and the owner replies. The answer is cached for a while.

{{predict}}

## Try it

Run `arp -a` to see the cached pairs of IP and MAC addresses. On Windows, `ipconfig /all` shows your MAC, your DHCP server and when the lease expires. In Wireshark, filter on `arp` and watch the questions fly past.

## Where it goes wrong

An address starting with `169.254` usually means your device ==never got a DHCP reply== and gave itself a temporary one. ARP also has no built in check of who is answering, so an attacker on the same network can claim to be the gateway. This is **ARP spoofing**, and it is one reason ==HTTPS matters on public wifi==: even if traffic passes through a stranger, they cannot easily read or change it.
