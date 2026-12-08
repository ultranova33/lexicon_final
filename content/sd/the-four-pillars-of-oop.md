---
{
 "title": "Four ideas behind every class",
 "topic": "The four pillars of OOP",
 "slug": "the-four-pillars-of-oop",
 "track": "sd",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your 900 line file works. Nobody dares to change it. What went wrong?",
 "byte": "Hiding a variable is not secrecy. It is a promise that you can change it later.",
 "teaser": "Next stop: why \"has a\" often beats \"is a\".",
 "explain": "the four pillars of object oriented programming",
 "sources": [
  {
   "title": "Wikipedia: Object-oriented programming",
   "url": "https://en.wikipedia.org/wiki/Object-oriented_programming"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Interface",
   "def": "A list of methods a class promises to offer."
  }
 ],
 "quiz": [
  {
   "q": "Making a balance private and changing it only through deposit() is",
   "options": [
    "Inheritance",
    "Recursion",
    "Encapsulation"
   ],
   "answer": 2,
   "why": "The object guards its own data."
  },
  {
   "q": "Code that works with any PaymentMethod without knowing its type uses",
   "options": [
    "Polymorphism",
    "A global variable",
    "A loop"
   ],
   "answer": 0,
   "why": "One call, many behaviours."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A subclass overrides pay(). Code holds it as the parent type and calls pay(). Which version runs?",
    "options": [
     "The parent's",
     "The subclass's",
     "Neither"
    ],
    "answer": 1,
    "why": "The object decides at run time. That is polymorphism."
   }
  }
 ],
 "checked": false
}
---

A college fest app starts small. Then it handles UPI, cards and cash, and one change breaks three things. Object oriented programming gives you four ways to stop that.

## Think of a vending machine

You press buttons and get a drink. You cannot reach into the coin box, and you do not care how the motor works. The analogy stops at inheritance, which machines do not do.

## The four pillars

1. **Encapsulation:** keep data private and change it only through methods. A `Wallet` should never let outside code set its balance to a negative number.
2. **Abstraction:** show what something does and hide how. You call `send()` without knowing whether it uses email or SMS.
3. **Inheritance:** a class reuses and extends another. `PremiumUser` is a `User` with extras.
4. **Polymorphism:** the same call behaves differently depending on the object.

{{predict}}

## In code

```
interface PaymentMethod { void pay(int amount); }

class Upi implements PaymentMethod {
  public void pay(int amount) { /* open UPI app */ }
}
class Card implements PaymentMethod {
  public void pay(int amount) { /* ask for card */ }
}

void checkout(PaymentMethod m) { m.pay(500); }
```

`checkout` never changes when you add a new way to pay.

## Try it

Take an old project and find an `if type == ...` chain. Replace it with an interface and one class per branch. IntelliJ IDEA can extract an interface for you from the Refactor menu.

## Mistakes beginners make

Writing a getter and a setter for every private field is not encapsulation. It is a public field with extra typing. Ask what the object should be allowed to do, and ==expose that==: `deposit()` and `withdraw()`, not `setBalance()`.

The other mistake is using inheritance only to borrow a few lines of code. If a `Stack` extends a list, callers can insert into the middle and it stops being a stack. Hold the list inside instead. A good test is to say "a child is a parent" out loud. If it sounds wrong, it probably is.

## In a real codebase

Interviewers rarely want four definitions. They give you a parking lot or a library and watch whether ==data stays private and new types can be added without editing old code==. Deep inheritance chains are a common trap: a change at the top ripples everywhere, so say out loud why you chose each parent.
