---
{
 "title": "Fail loudly, fail clearly",
 "topic": "Clean interfaces and error handling",
 "slug": "clean-interfaces-and-error-handling",
 "track": "lld",
 "order": 11,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your function returns null. Did it find nothing, or did the database crash?",
 "byte": "An empty catch block does not fix an error. It hides the evidence.",
 "teaser": "Next stop: producer, consumer and thread safety.",
 "explain": "how to design a method that is hard to misuse",
 "sources": [
  {
   "title": "Microsoft: REST API design best practices",
   "url": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Exception",
   "def": "A signal that something went wrong, which travels up until handled."
  }
 ],
 "quiz": [
  {
   "q": "A good error message should",
   "options": [
    "Be as short as \"error\"",
    "Show the database password",
    "Say what failed and what to do"
   ],
   "answer": 2,
   "why": "Help the next person without leaking secrets."
  },
  {
   "q": "Where should you catch an exception?",
   "options": [
    "Never",
    "Where you can do something useful about it",
    "In every single method"
   ],
   "answer": 1,
   "why": "Otherwise let it travel up."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A search finds no matching books. What should it return?",
    "options": [
     "An empty list",
     "Throw a crash",
     "null"
    ],
    "answer": 0,
    "why": "The caller can loop over it safely."
   }
  }
 ],
 "checked": false
}
---

Other people will call your code, including you in six months. A clean interface makes the right use easy.

## Think of an ATM

Few buttons, clear messages, and it never silently keeps your money. Software can go further and refuse wrong input before anything happens.

## Habits that help

1. Name methods by what they do: `reserveSeat`, not `process`.
2. Take specific types, such as `SeatId`, instead of loose strings.
3. Validate input at the door.
4. Separate "not found" from "something broke".

{{predict}}

## In code

```
Optional<Booking> find(BookingId id);

Booking reserve(SeatId seat, UserId user)
    throws SeatTakenException;
```

The signature tells the caller what can happen.

## At the API level

Use status codes properly: 400 for bad input, 404 for missing, 409 for a conflict, 500 when you broke. Return a short error code and a readable message.

## Try it

Search your project for `catch` blocks that do nothing, or `except: pass` in Python. Give each one a decision: handle it, log it with context, or let it through.

## A before and after

Before: `process(String a, String b, boolean flag)` returns null when anything goes wrong. The caller cannot tell which argument is which, what the flag does, or why it failed.

After: `transfer(AccountId from, AccountId to, Money amount)` returns a receipt, and throws `InsufficientBalance` or `AccountNotFound`. Mixing up two strings is no longer possible if each has its own type, and every failure has a name.

Log errors once, at the place that handles them, with enough context to find the request. Logging the same exception at five levels makes one problem look like five.

## In a real codebase

Retries only make sense for temporary failures, such as a timeout, not for invalid input. Say which is which. AI tools often generate code that catches everything and carries on, so spotting that in review is a useful skill. In a design round, mentioning failure cases before you are asked is one of the clearest signs of experience.
