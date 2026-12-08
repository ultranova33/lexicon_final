---
{
 "title": "Gates and tunnels",
 "topic": "Firewalls and VPNs",
 "slug": "firewalls-and-vpns",
 "track": "networking",
 "order": 13,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "College wifi blocks a site, and a VPN opens it. What changed?",
 "byte": "A VPN hides your traffic from the local network, but the VPN provider can see where you go.",
 "teaser": "Next stop: TLS certificates and encryption.",
 "explain": "what a firewall filters and what a VPN protects",
 "sources": [
  {
   "title": "Wikipedia: Firewall",
   "url": "https://en.wikipedia.org/wiki/Firewall_(computing)"
  },
  {
   "title": "Wikipedia: Virtual private network",
   "url": "https://en.wikipedia.org/wiki/Virtual_private_network"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Rule",
   "def": "A condition that says which traffic to allow or block."
  }
 ],
 "quiz": [
  {
   "q": "A VPN mainly provides",
   "options": [
    "A faster processor",
    "Free storage",
    "An encrypted tunnel to another network"
   ],
   "answer": 2,
   "why": "Traffic looks like it comes from the far end."
  },
  {
   "q": "A stateful firewall remembers",
   "options": [
    "Passwords",
    "Your browsing history forever",
    "Which connections are already open"
   ],
   "answer": 2,
   "why": "So replies to your requests are allowed back."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A server runs a database that only your app server should reach. What should the firewall do?",
    "options": [
     "Block the app server",
     "Allow only the app server",
     "Allow everyone"
    ],
    "answer": 1,
    "why": "Open the smallest door that works."
   }
  }
 ],
 "checked": false
}
---

One tool decides what may pass. The other wraps traffic so outsiders cannot read it.

## Think of a campus

The gate guard checks a list and turns people away: that is a **firewall**. A covered corridor from your hostel to another campus, so nobody outside sees who walks in it: that is a **VPN**. The guard at the far end still sees you arrive.

## Firewalls

A firewall applies rules based on source, destination, port and protocol. A **stateful** firewall also tracks connections, so it lets replies to your own requests come back in. A safe starting rule is ==deny everything, then allow what is needed==.

A **web application firewall** goes further and inspects HTTP requests for attack patterns.

{{predict}}

## VPNs

A VPN client encrypts your packets and sends them to a VPN server, which forwards them. Companies use this to let staff reach internal systems. Common technologies are WireGuard, OpenVPN and IPsec.

==A VPN moves your trust, it does not remove it.== The local network can no longer read your traffic, but the VPN operator sits where it could see which sites you visit. It also does not make you anonymous or protect you from a fake login page.

## Try it

On Linux, `sudo ufw status` shows a simple firewall. On Windows, open "Windows Defender Firewall with Advanced Security" and read the inbound rules. In a cloud console, look at the security group of a test server and see which ports are open to the whole world.

## Real mistakes

The frequent one is a database or admin panel left open to every address, often "just for testing". Restrict by source, use a private network, and still require strong authentication. Also follow your college or company policy: using a VPN to get around rules can have consequences even when the technology works.
