---
{
 "title": "Do it later, reliably",
 "topic": "Message queues and Kafka",
 "slug": "message-queues-and-kafka",
 "track": "sd",
 "order": 23,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Checkout waits for an email to send. Why is the customer paying for that?",
 "byte": "Kafka does not delete a message just because someone read it.",
 "teaser": "Next stop: retries, circuit breakers and bulkheads.",
 "explain": "how queues and logs decouple producers from consumers",
 "sources": [
  {
   "title": "Apache Kafka: Introduction",
   "url": "https://kafka.apache.org/intro"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Offset",
   "def": "A consumer's position in a log."
  }
 ],
 "quiz": [
  {
   "q": "A queue between services mainly helps by",
   "options": [
    "Absorbing bursts and decoupling",
    "Replacing databases",
    "Making code shorter"
   ],
   "answer": 0,
   "why": "The producer does not wait for the consumer."
  },
  {
   "q": "In Kafka, ordering is guaranteed within",
   "options": [
    "A partition",
    "The whole cluster",
    "No scope at all"
   ],
   "answer": 0,
   "why": "Choose the key so related events share a partition."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A consumer processes a message, then crashes before confirming it. What happens next in most setups?",
    "options": [
     "The message is gone",
     "It is delivered again",
     "The queue is deleted"
    ],
    "answer": 1,
    "why": "So consumers must cope with repeats."
   }
  }
 ],
 "checked": false
}
---

Some work does not need to happen while the user waits: emails, thumbnails, reports.

## Think of a post box

You drop the letter and walk away. The postman collects it later. If the postman is busy, letters wait. Unlike a post box, a broker can confirm it has stored your message safely.

## Two shapes

A **task queue**, such as RabbitMQ or a cloud queue service, hands each message to one worker and removes it once confirmed.

A **log**, such as Apache Kafka, appends events to topics and keeps them for a set time. Each consumer group tracks its own offset, so the billing and analytics services can both read every order, and can replay old ones.

## Partitions

A topic is split into partitions for scale. Messages with the same key go to the same partition and stay in order. Within one consumer group, each partition is read by one consumer at a time.

{{predict}}

## At least once

Most systems promise **at least once** delivery, so duplicates happen. ==Make consumers idempotent==: record processed IDs, or write in a way that repeating changes nothing.

## Try it

Start RabbitMQ or Kafka with Docker using the official quickstart. Send ten messages with the consumer stopped, then start it and watch them arrive. Kill the consumer halfway through and see which come back.

## In a real system

==A queue hides slowness, it does not remove it.== Watch the backlog, often called consumer lag, and alert when it grows. Send messages that keep failing to a dead letter queue so one bad record cannot block the rest. Do not add a queue where the user needs the answer immediately, such as whether a password is correct. In design rounds, always say what happens if the consumer is down for an hour.
