---
{
 "title": "Design an elevator system",
 "topic": "Design an elevator system",
 "slug": "design-an-elevator-system",
 "track": "sd",
 "order": 13,
 "level": 2,
 "category": "Case study",
 "minutes": 3,
 "hook": "Three lifts, ten floors, everyone wants to go at once. Which lift comes?",
 "byte": "A lift that always serves the nearest call can leave you waiting forever.",
 "teaser": "Next stop: design a notification system.",
 "explain": "how to model lifts as state machines with a scheduler",
 "sources": [
  {
   "title": "Wikipedia: Elevator algorithm",
   "url": "https://en.wikipedia.org/wiki/Elevator_algorithm"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Starvation",
   "def": "A request that waits endlessly because others keep going first."
  }
 ],
 "quiz": [
  {
   "q": "A lift's direction and doors are well modelled as",
   "options": [
    "Strings typed by users",
    "States",
    "Separate databases"
   ],
   "answer": 1,
   "why": "Moving with open doors becomes impossible."
  },
  {
   "q": "Choosing which lift answers a call belongs in",
   "options": [
    "A scheduler",
    "The floor display",
    "The button class"
   ],
   "answer": 0,
   "why": "One place to change the policy."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A lift going up at floor 3 gets a call from floor 1 and a call from floor 5. With a sweep rule, which is served first?",
    "options": [
     "Floor 5",
     "Neither",
     "Floor 1"
    ],
    "answer": 0,
    "why": "It finishes its direction before turning back."
   }
  }
 ],
 "checked": false
}
---

The elevator problem tests states and scheduling.

## Ask first

How many lifts and floors? Is there a capacity limit? Buttons inside and outside? Any priority or emergency mode?

## The classes

- `Elevator`: current floor, direction, door state, set of stops.
- `Request`: floor and direction.
- `Scheduler`: picks an elevator.
- `Controller`: receives button presses.

```
enum Direction { UP, DOWN, IDLE }
interface Scheduler { Elevator pick(Request r, List<Elevator> all); }
```

## Moving sensibly

A common rule, similar to disk scheduling, is to ==keep going in one direction while there are stops ahead, then reverse==. Store stops above and below in two sorted sets, so the next stop is easy to find.

{{predict}}

## Choosing a lift

Score each: distance to the floor, whether it is already heading that way, and how many stops it has. Keeping this behind an interface lets you swap the policy for morning rush hour.

## Try it

Simulate one lift with a loop that moves a floor per tick and prints its state. Add a second lift only after the first behaves.

## Where candidates slip

It is tempting to start with a clever algorithm. Start with one lift, one request type and clear states, then grow. Another slip is treating a hall call and a cabin button as the same thing. A hall call has a direction, while a cabin press only has a floor, and the scheduler needs to know the difference.

Think about full lifts too. A lift at capacity should skip hall calls but still stop where its riders want to get off. Say what happens when a lift goes out of service: its pending hall calls go back to the scheduler.

## What strong answers add

Separate button presses from movement by putting requests in a queue, since presses arrive at any moment. Name the states where a command is illegal, such as moving with the door open. Talk about fairness: ==a nearest first rule can starve a far floor==. You do not need the best algorithm, you need one that is clear and easy to replace.
