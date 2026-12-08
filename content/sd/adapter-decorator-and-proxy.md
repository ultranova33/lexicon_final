---
{
 "title": "Three wrappers, three jobs",
 "topic": "Adapter, Decorator and Proxy",
 "slug": "adapter-decorator-and-proxy",
 "track": "sd",
 "order": 6,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "The library speaks XML. Your code speaks JSON. Do you rewrite one of them?",
 "byte": "Adapter changes the shape, decorator adds behaviour, proxy controls access.",
 "teaser": "Next stop: Strategy and Observer.",
 "explain": "how to tell adapter, decorator and proxy apart",
 "sources": [
  {
   "title": "Refactoring Guru: Structural patterns",
   "url": "https://refactoring.guru/design-patterns/structural-patterns"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Wrapper",
   "def": "An object that holds another and forwards calls to it."
  }
 ],
 "quiz": [
  {
   "q": "Making an old payment library fit your new interface is",
   "options": [
    "Adapter",
    "Singleton",
    "Observer"
   ],
   "answer": 0,
   "why": "It translates one interface into another."
  },
  {
   "q": "Loading a heavy image only when first shown is",
   "options": [
    "A command",
    "A proxy",
    "A factory"
   ],
   "answer": 1,
   "why": "The stand in controls when the real object is used."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You add logging around a data source without changing its interface. Which pattern is it?",
    "options": [
     "Adapter",
     "Builder",
     "Decorator"
    ],
    "answer": 2,
    "why": "Same interface, extra behaviour."
   }
  }
 ],
 "checked": false
}
---

All three wrap another object. ==The difference is **why**.==

## Think of travel gear

A plug adapter makes your charger fit a foreign socket. A phone cover adds protection while the phone stays a phone. A security guard stands in front of a door and decides who passes. Code wrappers can be stacked in ways real objects cannot.

## The three

- **Adapter:** turns one interface into the one you need.
- **Decorator:** keeps the interface and adds behaviour.
- **Proxy:** keeps the interface and controls access: lazy loading, permissions, caching.

{{predict}}

## In code

```
class LoggingStore implements Store {
  private final Store inner;
  LoggingStore(Store inner) { this.inner = inner; }
  public void save(Item i) {
    log("saving " + i);
    inner.save(i);
  }
}
```

You can stack them: logging around retrying around the real store.

## Where you meet them

Java's `new BufferedReader(new InputStreamReader(System.in))` shows both: `InputStreamReader` adapts bytes to characters, and `BufferedReader` decorates a reader with buffering. Python's `@lru_cache` adds caching around a function. A reverse proxy such as Nginx is the same idea at server scale.

## Try it

Wrap one function in your project with a timing decorator and print how long it takes.

## A worked adapter

Say your code expects `PaymentGateway.charge(paise)`, but a vendor library offers `makePayment(rupees, currency)`. Write `VendorAdapter implements PaymentGateway`. Inside `charge`, convert paise to the vendor's format, call the library, and translate its errors into yours.

Now the vendor's names, types and quirks live in one file. If you change provider, you write a second adapter and leave the rest of the application alone. The mistake to avoid is letting vendor types leak out as return values, which ties everything to them again.

## In a real codebase

Reach for an adapter at the edges of your system, so a vendor change touches one class. Use decorators for concerns that repeat everywhere, such as logging and retries. Interviewers often ask for the difference between decorator and proxy: say that the code can look the same, but the intent differs, ==adding behaviour against controlling access==.
