---
{
 "title": "When the network splits",
 "topic": "The CAP theorem",
 "slug": "the-cap-theorem",
 "track": "dbms",
 "order": 14,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "Two data centres cannot talk. Should the app keep taking orders?",
 "byte": "CAP is only about what happens during a network partition, not every day.",
 "teaser": "Next stop: SQL against NoSQL.",
 "explain": "what CAP really says",
 "sources": [
  {
   "title": "Wikipedia: CAP theorem",
   "url": "https://en.wikipedia.org/wiki/CAP_theorem"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Partition",
   "def": "A network fault that stops some machines talking to others."
  }
 ],
 "quiz": [
  {
   "q": "The C in CAP means",
   "options": [
    "The same as ACID consistency",
    "Compression",
    "Every read sees the latest write, as if there were one copy"
   ],
   "answer": 2,
   "why": "It is about copies agreeing."
  },
  {
   "q": "Without a partition, a system",
   "options": [
    "Cannot work",
    "Can offer both consistency and availability",
    "Must drop one anyway"
   ],
   "answer": 1,
   "why": "The forced choice arises during a partition."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "During a partition, a system refuses writes on the cut off side to avoid conflicts. It is choosing",
    "options": [
     "Consistency over availability",
     "Speed over storage",
     "Availability over consistency"
    ],
    "answer": 0,
    "why": "It gives up answering rather than risk disagreement."
   }
  }
 ],
 "checked": false
}
---

Once data lives on several machines, the network between them can fail. CAP describes what you can promise then.

## The three letters

- **Consistency:** every read returns the latest write, or an error.
- **Availability:** every request to a working node gets a non error response.
- **Partition tolerance:** the system keeps going despite messages being lost between nodes.

## Think of two ticket counters

Both sell from the same pool and phone each other after each sale. The phone line dies. Either one counter stops selling, or both continue and may sell the same seat twice. There is no third option until the line returns.

## The real choice

Networks do fail, so partition tolerance is not something you can skip. ==During a partition you choose consistency or availability.== The popular "pick any two" is misleading.

{{predict}}

## Not one choice per company

Different features can choose differently. A shopping cart may accept writes and merge them later. A bank balance check before a withdrawal should rather fail than guess. Many databases let you tune this per request, for instance by how many replicas must confirm.

With N replicas, if each write is confirmed by W and each read asks R, then `R + W > N` means ==read and write sets overlap==. That helps a read find the newest value, though real systems need more care around failures.

## The other half of the story

Even when everything is healthy, waiting for distant copies to agree adds delay. This latency against consistency trade is captured by an extension called **PACELC**.

## Try it

Take three variables as replicas in a small script. Cut one off with a flag, then implement both behaviours: reject writes without a majority, or accept everywhere and see the values differ.

## In interviews

Skip the slogan. Say: if these regions lose contact, this feature should stop, and this one should carry on and reconcile later. Then explain why, in terms of ==what mistake costs the business more==.
