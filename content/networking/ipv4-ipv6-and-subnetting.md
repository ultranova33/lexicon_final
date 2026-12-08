---
{
 "title": "Addresses, and how they run out",
 "topic": "IPv4, IPv6 and subnetting",
 "slug": "ipv4-ipv6-and-subnetting",
 "track": "networking",
 "order": 2,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "There are billions of devices and only about 4.3 billion old style addresses. How?",
 "byte": "An IPv6 address has 128 bits, enough that running out is no longer the worry.",
 "teaser": "Next stop: MAC, ARP and DHCP, how your device joins a network.",
 "explain": "how a subnet mask splits an address into network and host",
 "sources": [
  {
   "title": "IETF RFC 4632: CIDR address strategy",
   "url": "https://datatracker.ietf.org/doc/html/rfc4632"
  },
  {
   "title": "IETF RFC 8200: IPv6",
   "url": "https://datatracker.ietf.org/doc/html/rfc8200"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Subnet",
   "def": "A smaller network cut out of a larger address range."
  }
 ],
 "quiz": [
  {
   "q": "IPv4 addresses are how long?",
   "options": [
    "128 bits",
    "64 bits",
    "32 bits"
   ],
   "answer": 2,
   "why": "That gives about 4.3 billion combinations."
  },
  {
   "q": "Which of these is a private address?",
   "options": [
    "192.168.1.10",
    "1.1.1.1",
    "8.8.8.8"
   ],
   "answer": 0,
   "why": "The 192.168.0.0/16 range is reserved for local networks."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "How many addresses are in a /24 block?",
    "options": [
     "24",
     "65,536",
     "256"
    ],
    "answer": 2,
    "why": "32 bits minus 24 leaves 8 bits, and 2 to the power 8 is 256."
   }
  }
 ],
 "checked": false
}
---

Every device that talks on the internet needs an address so replies can find it. That is the job of IP.

## Think of a postal address

The pin code gets mail to an area, and the house number finds the door. An IP address also has two parts: ==a network part and a host part==. Unlike pin codes, the split point can be chosen by whoever manages the block.

## IPv4 and IPv6

**IPv4** is 32 bits, written as four numbers from 0 to 255, such as `192.168.1.10`. **IPv6** is 128 bits, written in hexadecimal groups, such as `2001:db8::1`. The double colon stands for a run of zero groups. IPv6 was designed because IPv4 space is too small.

Some IPv4 ranges are private and not routed on the public internet: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`.

## CIDR notation

`192.168.1.0/24` means the first 24 bits name the network. The remaining 8 bits number the hosts. ==A bigger number after the slash means a smaller network.==

{{predict}}

In a normal IPv4 subnet, two addresses are not given to devices: the network address and the broadcast address. So a /24 has 254 usable hosts.

## Splitting further

Borrow one host bit and a /24 becomes two /25 networks of 128 addresses each: `.0` to `.127` and `.128` to `.255`. Borrow two bits and you get four /26 networks of 64.

## Try it

Run `ipconfig` on Windows or `ip addr` on Linux. Find your address and mask. A mask of `255.255.255.0` is the same as /24. Work out the first and last usable address by hand, then check with an online subnet calculator.

## In real systems

Cloud networks ask you to choose a CIDR block before you create anything. Pick one too small and you run out when services grow. Pick ranges that overlap with another network and connecting them later is painful. ==Plan address ranges early, because renumbering is slow work.==
