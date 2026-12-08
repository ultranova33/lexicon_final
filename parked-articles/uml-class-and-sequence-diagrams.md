---
{
 "title": "Draw it before you code it",
 "topic": "UML class and sequence diagrams",
 "slug": "uml-class-and-sequence-diagrams",
 "track": "lld",
 "order": 10,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Three teammates \"agreed\" on the design. All three built something different.",
 "byte": "A five minute sketch can save a weekend of rewriting.",
 "teaser": "Next stop: clean interfaces and error handling.",
 "explain": "what class and sequence diagrams each show",
 "sources": [
  {
   "title": "Mermaid: Class diagrams",
   "url": "https://mermaid.js.org/syntax/classDiagram.html"
  },
  {
   "title": "Mermaid: Sequence diagrams",
   "url": "https://mermaid.js.org/syntax/sequenceDiagram.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Association",
   "def": "A line showing that one class uses or knows another."
  }
 ],
 "quiz": [
  {
   "q": "A class diagram mainly shows",
   "options": [
    "Structure and relationships",
    "Server costs",
    "Run time order"
   ],
   "answer": 0,
   "why": "Classes, fields, methods and links."
  },
  {
   "q": "A filled diamond usually means",
   "options": [
    "Composition, where the part dies with the whole",
    "Inheritance",
    "A database"
   ],
   "answer": 0,
   "why": "A hollow diamond is the looser aggregation."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You want to show the order of calls when a user pays. Which diagram?",
    "options": [
     "ER diagram",
     "Class diagram",
     "Sequence diagram"
    ],
    "answer": 2,
    "why": "Sequence diagrams show messages over time."
   }
  }
 ],
 "checked": false
}
---

UML is a shared drawing language. For interviews and team work, two diagrams do most of the job.

## Think of a house plan and a recipe

The floor plan shows what exists and how rooms connect. The recipe shows what happens in what order. Neither is the house or the food.

## Class diagram

Boxes for classes, with fields and methods. Lines for relationships: inheritance, composition, simple use. Add counts, such as one `Library` to many `Book`.

## Sequence diagram

Participants across the top, time flowing downwards, arrows for calls and replies.

{{predict}}

## Draw with text

Mermaid turns text into diagrams, and GitHub renders it inside Markdown files.

```
sequenceDiagram
  User->>App: Tap Pay
  App->>Gateway: Create payment
  Gateway-->>App: Success
  App-->>User: Receipt
```

## Try it

Paste that into a `.md` file in a repository, inside a code block marked `mermaid`, and view it on GitHub. Add a failure path using an `alt` block.

## Reading the arrows

A hollow triangle points from a child to its parent. A dashed line with the same triangle means a class implements an interface. A plain line means the two know each other, and numbers at the ends say how many.

In sequence diagrams, a solid arrow is usually a call and a dashed one a reply. Do not worry about perfect notation. If your teammate can read it and spot a mistake, the diagram has done its job. Name methods on the arrows, since vague labels like "process data" hide the very questions you drew the diagram to answer.

## In a real codebase

Keep diagrams small and current. A giant chart of every class is out of date the day it is drawn. In a low level design round, sketch the main classes and their relationships first, then walk one important request through them. That second step often exposes a missing class or a method on the wrong object, and shows the interviewer how you think.
