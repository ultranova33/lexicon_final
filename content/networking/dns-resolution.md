---
{
 "title": "How your laptop finds a website",
 "topic": "DNS resolution",
 "slug": "dns-resolution",
 "track": "networking",
 "order": 9,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You type a name. Computers only understand numbers. Who translates?",
 "byte": "Finding one website can take three kinds of server before a single pixel loads.",
 "teaser": "Next stop: HTTP, the language you speak once you have found the server.",
 "explain": "how a domain name turns into an IP address",
 "sources": [
  {
   "title": "AWS: What is DNS?",
   "url": "https://aws.amazon.com/route53/what-is-dns/"
  }
 ],
 "glossary": [
  {
   "term": "IP address",
   "def": "The number that identifies a machine on a network."
  },
  {
   "term": "TTL",
   "def": "Time to live. How long an answer may be kept before asking again."
  }
 ],
 "quiz": [
  {
   "q": "Which server does your device usually ask first?",
   "options": [
    "A recursive resolver",
    "The authoritative server",
    "The root server"
   ],
   "answer": 0,
   "why": "The resolver does the legwork on your behalf."
  },
  {
   "q": "Which server actually holds the records for a domain?",
   "options": [
    "The authoritative name server",
    "Your browser",
    "The TLD server"
   ],
   "answer": 0,
   "why": "TLD servers only point you to it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You visit the same site twice within a minute. What happens the second time?",
    "options": [
     "A saved answer is reused",
     "The whole lookup runs again",
     "The site emails you its address"
    ],
    "answer": 0,
    "why": "Resolvers keep answers for a while, so the second visit skips most of the walk."
   }
  }
 ],
 "checked": false,
 "sourced": true
}
---

You type `irctc.co.in` and press Enter. Your laptop has no idea where that is. Networks deliver data to IP addresses, numbers like `192.0.2.44`, not to names. DNS, the Domain Name System, is ==how a name becomes a number==.

## Think of directory enquiries

You ask a helpful friend for someone's number. If they know it, they tell you. If not, they ask around until they find whoever keeps the official record. The analogy stops there: DNS has a strict chain of who to ask.

{{predict}}

## The walk, step by step

1. Your browser sends the question to a **recursive resolver**, often run by your internet provider. It owns no records. Its job is to fetch answers for you.
2. If the resolver has a recent answer, it replies at once. Done.
3. If not, it asks a **root name server**, which says: for names ending in `.com`, go to these servers.
4. The **TLD server** for `.com` replies with the domain's **authoritative name servers**.
5. An authoritative server holds the real record and returns the IP address.

The resolver passes the address back, and your browser connects.

## Why it feels instant

The resolver caches each answer for a time set by the domain owner, called the TTL. Many people asking for the same popular site are served from cache.

The catch: if you move your website to a new server, old answers can linger until the TTL runs out. Teams often lower the TTL a day before a migration.

## Try it with real tools

Open a terminal and run `nslookup example.com`. On Linux or macOS, `dig example.com` also shows the TTL. Run it twice and you may see the number counting down: that is the cache at work. `dig +trace example.com` shows the walk from the root.

## At scale

Companies run authoritative DNS on managed services such as Amazon Route 53 so that no single machine decides whether their name resolves. When DNS fails, healthy servers look dead, because nobody can find them.

The thing to remember: ==a resolver finds the answer, authoritative servers own it==, and caching trades freshness for speed.
