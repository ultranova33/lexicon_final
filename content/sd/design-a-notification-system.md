---
{
 "title": "Design a notification system",
 "topic": "Design a notification system",
 "slug": "design-a-notification-system",
 "track": "sd",
 "order": 14,
 "level": 2,
 "category": "Case study",
 "minutes": 3,
 "hook": "One event, then email, SMS and push. What if the SMS provider is down?",
 "byte": "The hardest part of sending a message is not sending it twice.",
 "teaser": "Next stop: design a ticket booking system.",
 "explain": "how publish and subscribe keeps senders independent",
 "sources": [
  {
   "title": "Wikipedia: Publish-subscribe pattern",
   "url": "https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Publish and subscribe",
   "def": "Senders announce events without knowing who is listening."
  }
 ],
 "quiz": [
  {
   "q": "To avoid sending the same alert twice, store",
   "options": [
    "Nothing",
    "The user's password",
    "A unique ID for each event and channel"
   ],
   "answer": 2,
   "why": "Check it before sending."
  },
  {
   "q": "User choices like \"no SMS at night\" belong in",
   "options": [
    "The database name",
    "Preferences checked before sending",
    "The provider's code"
   ],
   "answer": 1,
   "why": "Decide before a message is queued or sent."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The SMS provider is slow. With a separate queue per channel, what happens to email?",
    "options": [
     "It carries on",
     "It waits too",
     "It is deleted"
    ],
    "answer": 0,
    "why": "One channel's trouble stays in its own queue."
   }
  }
 ],
 "checked": false
}
---

An order ships. The user should hear about it on the channels they chose, once.

## Think of a college notice

The office announces. Clubs, hostels and students each act in their own way. A real notice board cannot check that you read it, and a system often cannot either.

## The pieces

1. A service publishes an event such as `OrderShipped`.
2. A notification service looks up the user's preferences.
3. It creates ==one job per channel, each in its own queue==.
4. Workers call the email, SMS or push provider.
5. Results are recorded.

## The classes

```
interface Channel { SendResult send(Message m); }
class EmailChannel implements Channel { }
class SmsChannel implements Channel { }
class PushChannel implements Channel { }
```

Adding WhatsApp means one new class.

{{predict}}

## When sending fails

Retry with a growing delay and a limit. After the limit, move the job to a dead letter queue for someone to inspect. Give each job a unique key so a retry does not send a duplicate.

## Try it

Build a tiny version where each channel just prints. Make one channel throw randomly and add retries. Real tools to explore are Firebase Cloud Messaging for push, and RabbitMQ for queues.

## Where candidates slip

Calling the providers directly inside the order request is the usual first draft. Then a slow SMS gateway makes checkout slow, and a failure there can fail the order. Put the job in a queue and return to the user straight away.

The other slip is promising exactly once delivery. A worker can send a message and crash before recording it, so a retry may send again. Unique keys shrink that window, and some providers help, but say honestly that ==rare duplicates are possible==.

## What strong answers add

Mention rate limits per user so a bug cannot send a hundred messages, quiet hours, templates kept apart from code, and priority: an OTP must not wait behind a marketing blast. Using separate queues by priority is a simple answer that interviewers like.
