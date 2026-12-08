---
{
 "title": "Objects, one piece at a time",
 "topic": "Builder",
 "slug": "builder",
 "track": "lld",
 "order": 6,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "new User(\"Asha\", null, null, true, false, null). Which one was the phone number?",
 "byte": "Six constructor arguments in a row is a bug waiting for a tired developer.",
 "teaser": "Next stop: Adapter, Decorator and Proxy, three kinds of wrapper.",
 "explain": "why a builder beats a long constructor",
 "sources": [
  {
   "title": "Refactoring Guru: Builder",
   "url": "https://refactoring.guru/design-patterns/builder"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Immutable",
   "def": "An object that cannot change after it is created."
  }
 ],
 "quiz": [
  {
   "q": "Where is validation best placed in a builder?",
   "options": [
    "Nowhere",
    "In every caller",
    "In build()"
   ],
   "answer": 2,
   "why": "The object is only created if it is valid."
  },
  {
   "q": "A builder is most useful when",
   "options": [
    "There is one field",
    "The class has no data",
    "There are many optional fields"
   ],
   "answer": 2,
   "why": "Callers set only what they need."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two String parameters sit side by side and you swap them by mistake. What does the compiler do?",
    "options": [
     "Reports an error",
     "Accepts it silently",
     "Fixes it"
    ],
    "answer": 1,
    "why": "Both are strings, so the types match."
   }
  }
 ],
 "checked": false
}
---

Some objects have a few required fields and many optional ones. Long constructors turn into guessing games.

## Think of ordering a custom sandwich

You choose bread, then fillings, then sauces, then say "done". Unlike a sandwich, you can reuse the same order slip to make another.

## How it works

1. The builder collects values through named methods.
2. Each method returns the builder, so calls chain.
3. `build()` checks the rules and creates the object.

{{predict}}

## In code

```
Request r = Request.builder("https://example.com")
    .method("POST")
    .header("Accept", "application/json")
    .timeoutSeconds(5)
    .build();
```

The required value goes into `builder()`. Everything else is optional and labelled. The final object can be immutable, which makes it safe to share between threads.

## Where you meet it

Java's `StringBuilder` shares the name and the chaining style. The OkHttp library builds requests with `Request.Builder`. In Java projects, Lombok's `@Builder` annotation writes the code for you. Languages with named arguments, such as Python and Kotlin, often need it less.

## Try it

Convert a constructor with five or more parameters in your own project and compare the calling code before and after.

## A mistake to avoid

A builder does not protect you if `build()` checks nothing. A request without a URL or a booking with no seat should fail right there, with a message that names the missing field. Required values are even safer as arguments to the first method, because the compiler then refuses to let anyone forget them.

Also avoid reusing one builder across threads. Builders hold changing state, while the object they produce can be frozen and shared freely.

## In a real codebase

The cost is extra code, so use it when readability or validation earns it. In an interview, a builder is a natural answer for configuration objects, queries or a pizza order with toppings. Mention that validating in `build()` means an invalid object can never exist.
