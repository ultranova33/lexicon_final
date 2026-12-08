---
{
 "title": "One and only one",
 "topic": "Singleton",
 "slug": "singleton",
 "track": "sd",
 "order": 4,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Two parts of your app each open their own config. They disagree. Who is right?",
 "byte": "The easiest pattern to write is one of the hardest to test.",
 "teaser": "Next stop: Factory, or asking for an object without naming its class.",
 "explain": "how a thread safe singleton works and when to avoid it",
 "sources": [
  {
   "title": "Refactoring Guru: Singleton",
   "url": "https://refactoring.guru/design-patterns/singleton"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Instance",
   "def": "One actual object made from a class."
  }
 ],
 "quiz": [
  {
   "q": "A singleton guarantees",
   "options": [
    "Automatic thread safety of all methods",
    "One instance and one way to reach it",
    "No memory use"
   ],
   "answer": 1,
   "why": "Its methods still need their own care."
  },
  {
   "q": "A common criticism is that it",
   "options": [
    "Cannot hold data",
    "Hides dependencies and hurts testing",
    "Only works in Java"
   ],
   "answer": 1,
   "why": "Global state is hard to swap out."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two threads call a simple \"if null then create\" getter at once. What can happen?",
    "options": [
     "Exactly one object always",
     "The program cannot compile",
     "Two objects may be created"
    ],
    "answer": 2,
    "why": "Both can pass the null check before either assigns."
   }
  }
 ],
 "checked": false
}
---

A logger, a configuration, a connection pool. Sometimes the program should have exactly one. The **Singleton** pattern enforces that.

## Think of a college principal

There is one office, and everyone goes to the same one. The analogy breaks in software, where each server process can have its own "principal".

## How it works

==Make the constructor private and provide one static way to get the object.==

{{predict}}

## A thread safe version in Java

```
class Config {
  private Config() {}
  private static class Holder {
    static final Config INSTANCE = new Config();
  }
  public static Config get() { return Holder.INSTANCE; }
}
```

The inner class is loaded only on first use, and the language makes that loading safe between threads. An `enum` with one value is another short and safe choice.

## The better habit in many apps

Create one object at startup and pass it to whoever needs it. Frameworks such as Spring manage beans as single instances by default, so you get one object without hard coding global access.

## Try it

Write the naive version, start 100 threads that call it, and print each object's hash code. Add a small sleep inside the constructor to make the race easier to see.

## What goes wrong in tests

Suppose a service calls `Config.get()` deep inside a method. A test cannot hand it a different configuration, and one test that changes the shared object can make the next one fail. The failures then depend on the order tests run in, which is miserable to debug. Passing the object through the constructor removes the problem: each test builds its own, and anyone reading the class can see what it depends on.

## In a real codebase

Interviewers like this one because it leads to follow ups: lazy creation, thread safety, and testing. Also say where it stops: ==with ten servers you have ten singletons==, so anything that must be unique across the system, such as a counter or a lock, belongs in a shared store like a database or Redis.
