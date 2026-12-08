---
{
 "title": "Undo buttons and order statuses",
 "topic": "Command and state machines",
 "slug": "command-and-state-machines",
 "track": "sd",
 "order": 8,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Can a cancelled order be delivered? Your if statements say maybe.",
 "byte": "Every \"impossible\" status your app has shown was a missing state rule.",
 "teaser": "Next stop: producer, consumer and thread safety.",
 "explain": "how commands enable undo and state machines block illegal moves",
 "sources": [
  {
   "title": "Refactoring Guru: Command",
   "url": "https://refactoring.guru/design-patterns/command"
  },
  {
   "title": "Refactoring Guru: State",
   "url": "https://refactoring.guru/design-patterns/state"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Transition",
   "def": "A permitted move from one state to another."
  }
 ],
 "quiz": [
  {
   "q": "A command object usually contains",
   "options": [
    "Only a name",
    "A database",
    "An action and what is needed to run it"
   ],
   "answer": 2,
   "why": "So it can be queued, logged or undone."
  },
  {
   "q": "The main gain of a state machine is",
   "options": [
    "Less memory",
    "Illegal moves become impossible or explicit",
    "No testing needed"
   ],
   "answer": 1,
   "why": "The allowed moves are written down."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An order is DELIVERED and a cancel request arrives. What should a state machine do?",
    "options": [
     "Reject the move",
     "Delete the order",
     "Cancel it"
    ],
    "answer": 0,
    "why": "There is no transition from delivered to cancelled."
   }
  }
 ],
 "checked": false
}
---

A text editor needs undo. A shop needs orders that move in a sensible way. Both are about treating change as something you can name.

## Think of a waiter's slip

The order is written down, can wait in a queue, and can be struck off. Unlike a slip, a software command can also know how to reverse itself.

## Command

```
interface Command { void run(); void undo(); }
```

`AddText` remembers what it added. Keep a stack of executed commands, and undo pops the last one.

## State machine

==List the states and the allowed moves.==

```
enum Status { PLACED, PAID, SHIPPED, DELIVERED, CANCELLED }

Map<Status, Set<Status>> allowed = Map.of(
  PLACED, Set.of(PAID, CANCELLED),
  PAID, Set.of(SHIPPED, CANCELLED),
  SHIPPED, Set.of(DELIVERED));
```

{{predict}}

When states behave very differently, the **State** pattern gives each its own class.

## Try it

Draw the states of a library book: available, issued, reserved, lost. Then check your table has an answer for every action in every state. The XState library lets you write and visualise such machines in JavaScript.

## Why not just booleans

Many projects start with `isPaid`, `isShipped` and `isCancelled`. Three booleans allow eight combinations, and several make no sense, such as shipped and cancelled but unpaid. One status field allows only the states you named.

Add a history table as well, with the old status, new status, time and who did it. When a customer asks why their order was cancelled, you can answer from data instead of guessing.

Undo has a limit too. You cannot unsend an email, so some commands need a compensating action, like a follow up message or a refund, and some should simply be marked as not reversible.

## In a real codebase

In a database, update status with a condition, such as `WHERE id = 5 AND status = 'PAID'`, ==so two requests cannot both move the same order==. Elevators, vending machines and bookings are classic interview problems that become much easier once you draw the states first.
