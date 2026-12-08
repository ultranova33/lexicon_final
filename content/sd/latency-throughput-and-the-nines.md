---
{
 "title": "How fast, how much, how often down",
 "topic": "Latency, throughput and the nines",
 "slug": "latency-throughput-and-the-nines",
 "track": "sd",
 "order": 17,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Average response time looks great. So why are users complaining?",
 "byte": "99.9 percent uptime still allows almost nine hours of outage a year.",
 "teaser": "Next stop: back of the envelope estimation.",
 "explain": "the difference between latency, throughput and availability",
 "sources": [
  {
   "title": "Google SRE Book: Service Level Objectives",
   "url": "https://sre.google/sre-book/service-level-objectives/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Percentile",
   "def": "The value below which that share of measurements fall."
  }
 ],
 "quiz": [
  {
   "q": "Throughput measures",
   "options": [
    "Disk size",
    "Delay of one request",
    "Work done per unit of time"
   ],
   "answer": 2,
   "why": "For example, requests per second."
  },
  {
   "q": "Two services in a chain, each 99 percent available, give about",
   "options": [
    "99 percent",
    "98 percent",
    "100 percent"
   ],
   "answer": 1,
   "why": "Both must work, so you multiply."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "99 requests take 100 ms and one takes 10 seconds. Which number exposes the slow one best?",
    "options": [
     "The median",
     "The average alone",
     "A high percentile or the maximum"
    ],
    "answer": 2,
    "why": "The median hides it completely."
   }
  }
 ],
 "checked": false
}
---

Three numbers describe how a system feels: how long you wait, how much it can handle, and how often it is there at all.

## Think of a toll plaza

**Latency** is how long your car takes to get through. **Throughput** is how many cars pass per minute. **Availability** is whether the plaza is open. Adding lanes raises throughput but does not make one attendant faster.

## Percentiles beat averages

p50 is the middle request. p95 and p99 show the slow tail. A page that makes many requests is likely to hit at least one slow one, ==so the tail matters more than it sounds==.

{{predict}}

## The nines

Availability is the share of time a service works.

- 99 percent: about 3.7 days down per year.
- 99.9 percent: about 8.8 hours.
- 99.99 percent: about 53 minutes.

Each extra nine costs far more, because you need spare machines, automatic failover and calmer releases.

## Chains and copies

If a request needs both A and B, ==their availabilities multiply==, so long chains get weaker. If either of two copies can serve it, you only fail when both are down, so redundancy helps, as long as they do not fail for the same reason.

## Try it

Open the browser developer tools, go to the Network tab and reload a site. Find the slowest request. Then run `ping` to a nearby and a faraway server and compare the round trip times.

## In a real system

Teams agree on a target, called a service level objective, such as "99 percent of requests finish within 300 milliseconds". The gap between that target and perfection is the error budget, which can be spent on releases and experiments. In an interview, give a number and a percentile instead of saying "low latency".
