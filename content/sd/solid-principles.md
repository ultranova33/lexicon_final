---
{
 "title": "SOLID without the lecture",
 "topic": "SOLID principles",
 "slug": "solid-principles",
 "track": "sd",
 "order": 3,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "One small feature request means editing eight files. Why?",
 "byte": "If your class needs \"and\" to describe it, it is probably two classes.",
 "teaser": "Next stop: Singleton, the most used and most abused pattern.",
 "explain": "what each SOLID principle protects you from",
 "sources": [
  {
   "title": "Wikipedia: SOLID",
   "url": "https://en.wikipedia.org/wiki/SOLID"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Dependency injection",
   "def": "Passing an object what it needs instead of letting it create it."
  }
 ],
 "quiz": [
  {
   "q": "Open closed means",
   "options": [
    "All fields are public",
    "Files must stay closed",
    "Open for extension, closed for modification"
   ],
   "answer": 2,
   "why": "Add behaviour without editing tested code."
  },
  {
   "q": "Dependency inversion asks high level code to depend on",
   "options": [
    "Concrete database classes",
    "Interfaces",
    "Global state"
   ],
   "answer": 1,
   "why": "Then the details can be swapped."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A Square extends Rectangle, and setting its width also changes its height. Which principle breaks?",
    "options": [
     "Single responsibility",
     "Liskov substitution",
     "Interface segregation"
    ],
    "answer": 1,
    "why": "Code expecting a rectangle gets surprised."
   }
  }
 ],
 "checked": false
}
---

==SOLID is five habits that make change cheap.== Picture the code for a canteen ordering app.

## Think of a well run kitchen

The cook cooks, the cashier bills, and a new cashier can take over without retraining the cook. Real kitchens bend these rules at rush hour, and so will you.

## The five, with one example each

- **Single responsibility:** `Order` should not also print bills and send emails.
- **Open closed:** add a festival discount by writing a new `DiscountRule`, not by editing a giant `if`.
- **Liskov substitution:** any subclass must work wherever the parent is expected.
- **Interface segregation:** do not force a coupon printer to implement `refund()`.
- **Dependency inversion:** billing depends on a `PaymentGateway` interface, not on one vendor's class.

{{predict}}

## In code

```
interface DiscountRule { int apply(int total); }

class Billing {
  private final List<DiscountRule> rules;
  Billing(List<DiscountRule> rules) { this.rules = rules; }
}
```

## Try it

Run SonarQube or your editor's inspections on a project and look at warnings about large classes and high complexity. Pick one class and split it by reason to change.

## How to spot a broken one

You rarely need the names to notice the symptoms. A class that changes in every pull request probably has too many jobs. A method that throws "not supported" in a subclass hints at a Liskov problem. An interface with fifteen methods, most left empty, needs splitting. A test that cannot run without a real database means business rules are tied to details.

Fix the one that is hurting today. Rewriting a whole project to satisfy all five at once usually produces more code and new bugs.

## In a real codebase

==These are guides, not laws.== Ten interfaces for a script nobody will extend is its own mess. In an interview, name a principle only when it explains a choice you just made: "I put pricing behind an interface so weekend rates do not touch the ticket class." When AI tools write code fast, noticing a class that does too much is exactly the review skill people test.
