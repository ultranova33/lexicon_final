---
{
 "title": "Ask for it, don't build it",
 "topic": "Factory and Abstract Factory",
 "slug": "factory-and-abstract-factory",
 "track": "sd",
 "order": 5,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Adding one new notification type means hunting for every \"new\" in the code. Why?",
 "byte": "The word \"new\" scattered everywhere is a hidden dependency.",
 "teaser": "Next stop: Adapter, Decorator and Proxy, three kinds of wrapper.",
 "explain": "the difference between a factory and an abstract factory",
 "sources": [
  {
   "title": "Refactoring Guru: Abstract Factory",
   "url": "https://refactoring.guru/design-patterns/abstract-factory"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Factory",
   "def": "Code whose job is to create and return objects."
  }
 ],
 "quiz": [
  {
   "q": "A simple factory mainly helps by",
   "options": [
    "Removing all classes",
    "Making code run faster",
    "Keeping creation logic in one place"
   ],
   "answer": 2,
   "why": "Callers depend on the interface only."
  },
  {
   "q": "An abstract factory creates",
   "options": [
    "A family of related objects",
    "Exactly one object ever",
    "Only strings"
   ],
   "answer": 0,
   "why": "Switch the factory and the whole family changes."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your app needs matching buttons and checkboxes for Android and iOS. Which fits best?",
    "options": [
     "Singleton",
     "Abstract factory",
     "Observer"
    ],
    "answer": 1,
    "why": "It creates a family that belongs together."
   }
  }
 ],
 "checked": false
}
---

Your app sends email today. Next month it needs SMS and WhatsApp. If every screen writes `new EmailSender()`, you will edit every screen.

## Think of a canteen counter

You ask for "tea" and get tea. You do not walk into the kitchen and make it. Unlike a counter, a factory can return something new each time or reuse an object.

## Factory

==One place decides which class to create.==

```
interface Notifier { void send(String msg); }

class NotifierFactory {
  static Notifier create(String channel) {
    return switch (channel) {
      case "sms" -> new SmsNotifier();
      case "email" -> new EmailNotifier();
      default -> throw new IllegalArgumentException(channel);
    };
  }
}
```

The related **Factory Method** pattern lets subclasses decide what to create by overriding one method.

{{predict}}

## Abstract factory

Here one factory object makes a whole matching set: `IosFactory` gives an iOS button and iOS checkbox, `AndroidFactory` gives the Android pair. You never get a mismatched mix.

## Try it

In Java, `Calendar.getInstance()` and `List.of()` are factory methods you already use: you ask, and the library picks the class.

## A mistake to avoid

A factory that returns one concrete class and takes a growing list of flags has stopped helping. If callers must know which flags produce which behaviour, the creation logic has leaked back out. Give the options names, or split into two factories.

Keep factories about creation only. Once a factory starts sending messages or saving records, it has taken on a second job and becomes hard to test. Return the object and let the caller use it. Fail clearly for an unknown type instead of returning null, so the mistake shows up where it happened.

## In a real codebase

The `switch` still changes when a channel is added. A map from name to creator lets new types register themselves. In a design round, ==introduce a factory when creation depends on input or configuration==. If there is only one class and no sign of a second, a constructor is clearer, and saying so counts in your favour.
