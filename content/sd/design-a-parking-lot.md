---
{
 "title": "Design a parking lot",
 "topic": "Design a parking lot",
 "slug": "design-a-parking-lot",
 "track": "sd",
 "order": 10,
 "level": 2,
 "category": "Case study",
 "minutes": 3,
 "hook": "Two cars reach the last free spot together. Who gets it?",
 "byte": "The parking lot question is not about cars. It is about what you ask first.",
 "teaser": "Next stop: design a rate limiter.",
 "explain": "how to model a parking lot and avoid double allocation",
 "sources": [
  {
   "title": "Wikipedia: Class diagram",
   "url": "https://en.wikipedia.org/wiki/Class_diagram"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Entity",
   "def": "A thing your system keeps track of."
  }
 ],
 "quiz": [
  {
   "q": "Pricing that changes by vehicle or hour is best modelled with",
   "options": [
    "A global variable",
    "A strategy interface",
    "A long if chain in Ticket"
   ],
   "answer": 1,
   "why": "New rules become new classes."
  },
  {
   "q": "To stop two gates giving out one spot you need",
   "options": [
    "A longer variable name",
    "More floors",
    "An atomic claim"
   ],
   "answer": 2,
   "why": "Check and mark in one step."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The interviewer says \"design a parking lot\". What should you do first?",
    "options": [
     "Write the Spot class",
     "Ask about requirements",
     "Pick a database"
    ],
    "answer": 1,
    "why": "Floors, vehicle types and pricing change the design."
   }
  }
 ],
 "checked": false
}
---

This is a classic design round. A good answer is a calm, ordered conversation.

## Start with questions

Which vehicles? Many floors? Several entry gates? How is the fee calculated? What happens when full? Write the answers down.

## The main classes

- `ParkingLot` has `Floor`s, each with `Spot`s.
- `Spot` has a size and a free or taken state.
- `Vehicle` has a number and a type.
- `Ticket` records vehicle, spot and entry time.
- `SpotFinder` chooses a spot.
- `FeePolicy` computes the charge.

```
interface FeePolicy { int fee(Ticket t, Instant exit); }
interface SpotFinder { Optional<Spot> find(VehicleType type); }
```

{{predict}}

## Walk through one car

Gate asks the finder for a spot, claims it, issues a ticket. At exit, the fee policy calculates, payment happens, and the spot is freed.

## The concurrency catch

==Finding and claiming must not be two separate steps.== In memory, use an atomic compare and set on the spot. With a database, update where the spot is still free and check that one row changed:

```
UPDATE spots SET taken = true
WHERE id = 42 AND taken = false;
```

## Try it

Write it in your language in 45 minutes with a small `main` that parks three vehicles. Then add an electric charging spot and see how many files you had to edit.

## Where candidates slip

A common mistake is one giant `ParkingLot` class that finds spots, prints tickets, takes payment and sends messages. Split by reason to change. Another is a subclass for every combination, such as `LargeElectricSpot`. Size and charging are separate properties, so store them as fields or small objects.

Also plan for the unhappy paths: a lost ticket, a failed payment at the exit gate, a car that stays overnight. Naming one or two, with a short answer for each, shows you think past the demo.

## What strong answers add

Keep free spots grouped by size so finding one does not mean scanning them all. Say what you are leaving out, such as reservations. Interviewers care more about ==clear responsibilities== and your handling of the two cars problem than about the number of classes. Think aloud, since the reasoning is what gets scored.
