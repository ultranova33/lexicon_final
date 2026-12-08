---
{
 "title": "Build with parts, not family trees",
 "topic": "Composition over inheritance",
 "slug": "composition-over-inheritance",
 "track": "sd",
 "order": 2,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A duck that cannot fly inherits from Bird, which can. Now what?",
 "byte": "Every extra level of inheritance is one more place a change can surprise you.",
 "teaser": "Next stop: SOLID, five rules for code that survives change.",
 "explain": "when to compose objects instead of inheriting",
 "sources": [
  {
   "title": "Wikipedia: Composition over inheritance",
   "url": "https://en.wikipedia.org/wiki/Composition_over_inheritance"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Composition",
   "def": "Building an object out of other objects it holds."
  }
 ],
 "quiz": [
  {
   "q": "Composition models which relationship?",
   "options": [
    "has a",
    "copies a",
    "is a"
   ],
   "answer": 0,
   "why": "A car has an engine."
  },
  {
   "q": "A main benefit of composition is",
   "options": [
    "Swapping a part at run time",
    "Fewer interfaces always",
    "Faster compilation"
   ],
   "answer": 0,
   "why": "Hand the object a different part."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You need 3 engine types and 3 body types. With only inheritance, how many leaf classes for every combination?",
    "options": [
     "3",
     "6",
     "9"
    ],
    "answer": 2,
    "why": "Each pairing needs its own class. With composition you write 6 parts."
   }
  }
 ],
 "checked": false
}
---

Inheritance feels neat at first. `Car`, then `ElectricCar`, then `ElectricSportsCar`. Then someone wants a hybrid sports truck, and the tree has no place for it.

## Think of a PC you assemble

You pick a processor, memory and storage and plug them in. Nobody builds a new species of computer for each choice. Unlike real parts, software parts cost nothing to copy.

## The difference

==Inheritance says **is a**==: the child gets everything the parent has, wanted or not. Composition says **has a**: an object holds other objects and passes work to them.

{{predict}}

## In code

```
interface Engine { void start(); }

class Car {
  private final Engine engine;
  Car(Engine engine) { this.engine = engine; }
  void drive() { engine.start(); }
}
```

`new Car(new ElectricEngine())` and `new Car(new PetrolEngine())` share one `Car` class. In tests you pass a fake engine and check what was called.

## When inheritance is still fine

Use it when the child truly can stand in for the parent everywhere, and the parent was designed to be extended. A framework that asks you to extend a base class is a normal example.

## Try it

React is a good place to see this: its documentation encourages building screens by combining components rather than extending them. Open a project and notice that you almost never extend your own components.

## A mistake to avoid

Do not turn every method into its own interface on day one. Look for the parts that really differ between cases, or that you want to fake in tests, such as a payment gateway or the clock. Those are worth passing in. A helper that formats a date can stay an ordinary function.

Also watch who creates the parts. If `Car` writes `new ElectricEngine()` inside its constructor, you have composition on paper but cannot swap anything.

## In a real codebase

In a design round, ==start with interfaces for the things that vary==, such as pricing or notification channel, and inject them. When asked for a new variant, you add a class and touch nothing else. The cost is more small objects and a bit of wiring, so do not split what will never change.
