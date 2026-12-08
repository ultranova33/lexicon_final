---
{
 "title": "Swap the rule, tell the crowd",
 "topic": "Strategy and Observer",
 "slug": "strategy-and-observer",
 "track": "sd",
 "order": 7,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Surge pricing today, flat pricing tomorrow. Must you rewrite the ride class?",
 "byte": "A YouTube subscribe button is a design pattern you can click.",
 "teaser": "Next stop: Command and state machines.",
 "explain": "how strategy and observer remove tangled conditionals",
 "sources": [
  {
   "title": "Refactoring Guru: Strategy",
   "url": "https://refactoring.guru/design-patterns/strategy"
  },
  {
   "title": "Refactoring Guru: Observer",
   "url": "https://refactoring.guru/design-patterns/observer"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Subscriber",
   "def": "An object that asked to be told when something happens."
  }
 ],
 "quiz": [
  {
   "q": "Strategy lets you",
   "options": [
    "Swap an algorithm behind one interface",
    "Create one instance",
    "Save undo history"
   ],
   "answer": 0,
   "why": "The caller does not change."
  },
  {
   "q": "A risk with observers is",
   "options": [
    "No interfaces",
    "Forgetting to unsubscribe",
    "Too few classes"
   ],
   "answer": 1,
   "why": "Old listeners keep objects alive and keep reacting."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An order is placed. Email, analytics and stock must all react. Which pattern avoids the order class knowing each of them?",
    "options": [
     "Builder",
     "Observer",
     "Singleton"
    ],
    "answer": 1,
    "why": "They subscribe, and the order just announces."
   }
  }
 ],
 "checked": false
}
---

Two patterns solve two everyday messes: a growing `if` chain, and one class that has to notify everybody.

## Think of a food delivery app

You choose how to pay, and the rest of the order stays the same. That is strategy. When the food leaves, you, the restaurant and the support screen all get an update. That is observer.

## Strategy

```
interface Pricing { int fare(int km); }

class Ride {
  private Pricing pricing;
  Ride(Pricing p) { pricing = p; }
  int total(int km) { return pricing.fare(km); }
}
```

==New rule, new class.== `Ride` stays untouched.

{{predict}}

## Observer

```
class Order {
  private final List<Consumer<Order>> listeners = new ArrayList<>();
  void onPlaced(Consumer<Order> l) { listeners.add(l); }
  void place() { listeners.forEach(l -> l.accept(this)); }
}
```

## Where you meet them

Passing a comparator to a sort is strategy. `addEventListener` in the browser is observer.

## Try it

In the browser console, add two click listeners to the page and click once. Both run, and neither knows about the other.

## A mistake to avoid

Not every `if` deserves a pattern. Two fixed cases that will never grow are clearer as an `if`. Reach for strategy when new variants keep arriving, or when each variant is long enough to want its own tests.

With observers, the trap is hidden order. If stock must be reserved before the email goes out, do not rely on which listener was added first. That is a sequence, so write it as one. ==Use observers for reactions that are independent of each other.== Also decide what happens when one throws: catch and log per listener, so one broken analytics call cannot stop the order.

## In a real codebase

Observers inside one process run in order by default, so a slow or failing listener can hold up or break the rest. Decide whether to run them asynchronously. Across services, the same idea becomes publish and subscribe with a broker. That bridge from a class diagram to a message queue is a strong thing to mention in a design interview.
