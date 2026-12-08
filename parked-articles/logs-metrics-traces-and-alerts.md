---
{
 "title": "Knowing what your system is doing",
 "topic": "Logs, metrics, traces and alerts",
 "slug": "logs-metrics-traces-and-alerts",
 "track": "hld",
 "order": 14,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "\"The app is slow.\" Where do you even look?",
 "byte": "If an alert needs no action, it is not an alert. It is noise.",
 "teaser": "Next stop: design a URL shortener.",
 "explain": "what logs, metrics and traces each answer",
 "sources": [
  {
   "title": "OpenTelemetry: Signals",
   "url": "https://opentelemetry.io/docs/concepts/signals/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Observability",
   "def": "How well you can understand a system from what it reports."
  }
 ],
 "quiz": [
  {
   "q": "Error rate over time is",
   "options": [
    "A log line",
    "A trace",
    "A metric"
   ],
   "answer": 2,
   "why": "A number measured repeatedly."
  },
  {
   "q": "A good alert is based on",
   "options": [
    "The time of day",
    "Symptoms users feel",
    "Every warning in the code"
   ],
   "answer": 1,
   "why": "For example, errors or slowness above a limit."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You want to know which of five services made one request slow. Which tool answers best?",
    "options": [
     "A single counter",
     "The source code alone",
     "A trace"
    ],
    "answer": 2,
    "why": "It shows time spent at each hop."
   }
  }
 ],
 "checked": false
}
---

Once code runs on servers you cannot see, it must tell you how it is doing.

## Think of a hospital

A monitor shows heart rate over time. The nurse's notes record events. A scan follows a problem through the body. The alarm rings only when someone must act.

## The three signals

- **Logs:** timestamped records of events. Best for details of one failure.
- **Metrics:** numbers over time, such as requests per second. Cheap to store and good for graphs and alerts.
- **Traces:** the path of one request across services, with the time spent at each step.

A shared **request ID** ties them together.

{{predict}}

## What to watch

A common starting set is latency, traffic, errors and saturation, meaning how full a resource is. Look at percentiles, not only averages.

## Better logs

```
{"level":"error","requestId":"a1f9",
 "event":"payment_failed","orderId":812}
```

Structured fields can be searched and counted. Never log passwords, card numbers or tokens.

## Try it

Add a request ID to a small web app, include it in every log line and return it in a response header. Cause an error, then find all lines for that one request. Prometheus with Grafana is a good free pair for graphs.

## A debugging path

A graph shows errors rising at 2 pm. A trace of one failing request shows the time going into the payment call. The logs for that request ID show a timeout. Three tools, one story.

## In a real system

Alert on what hurts users and give each alert a short note on what to check first. Too many false alarms and people stop reading them. Decide how long to keep data, since logging everything forever gets expensive. In design interviews, adding "here is how I would know this is broken" near the end takes a minute and shows you have thought beyond launch day.
