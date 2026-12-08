---
{
 "title": "Design a ticket booking system",
 "topic": "Design a ticket booking system",
 "slug": "design-a-ticket-booking-system",
 "track": "sd",
 "order": 15,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Seat F12 shows free to 500 people at once. Only one may have it.",
 "byte": "Booking apps hold your seat on a timer so that abandoned carts do not block everyone.",
 "teaser": "Next stop: high level design, starting with requirements.",
 "explain": "how to hold, confirm and release seats safely",
 "sources": [
  {
   "title": "PostgreSQL docs: Explicit locking",
   "url": "https://www.postgresql.org/docs/current/explicit-locking.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Hold",
   "def": "A temporary reservation that expires on its own."
  }
 ],
 "quiz": [
  {
   "q": "The safest place to stop double booking is",
   "options": [
    "One atomic database update or constraint",
    "A client side check",
    "The button colour"
   ],
   "answer": 0,
   "why": "Clients can all see stale data."
  },
  {
   "q": "A booking moves through",
   "options": [
    "Booked, then held",
    "Only one state",
    "Held, then booked or released"
   ],
   "answer": 2,
   "why": "A small state machine."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A user holds a seat and closes the app. What should happen?",
    "options": [
     "Seat stays blocked forever",
     "Hold expires and seat frees",
     "Seat is sold anyway"
    ],
    "answer": 1,
    "why": "That is why a hold carries an expiry time."
   }
  }
 ],
 "checked": false
}
---

Movie tickets, library books, lab slots. The shape is the same: many people want one thing.

## Think of a bag on a chair

You put your bag down to claim it, but if you do not come back, someone takes the bag off. Software needs that rule written down.

## The entities

`Show`, `Seat`, `ShowSeat` (a seat for one show, with a status), `Booking` and `Payment`.

## The flow

1. The user picks a seat.
2. The system **holds** it for a few minutes.
3. The user pays.
4. Success marks it booked. Failure or timeout releases it.

## Claiming safely

```
UPDATE show_seats
SET status = 'HELD', held_by = 7,
    held_until = now() + interval '5 minutes'
WHERE id = 12
  AND (status = 'FREE'
       OR (status = 'HELD' AND held_until < now()));
```

==If it changes one row, the seat is yours.== If zero, someone beat you.

{{predict}}

## Try it

Run that update from two database sessions inside transactions and watch the second one wait, then change nothing.

## Where candidates slip

Checking that a seat is free in one query and marking it in another leaves a gap where two people both see "free". One conditional update closes it, and a unique constraint on show and seat in the bookings table gives a second safety net.

Another slip is holding a database lock while the user types card details. That can take minutes and ties up a connection. A hold stored as data, with an expiry, costs nothing while the user thinks. If someone books four seats, claim them in one transaction and succeed or fail together.

## What strong answers add

Handle the nasty case: ==payment succeeds after the hold expired== and the seat has been taken. Then you must refund, so record every step. Make the payment call idempotent. For a huge release, put users in a waiting queue before the seat map so the database is not stampeded. Seat maps may be slightly stale, but the claim itself must be exact.
