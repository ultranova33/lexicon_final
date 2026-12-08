---
{
 "title": "Giving a robot a sensible to-do list",
 "topic": "Behaviour trees",
 "slug": "behaviour-trees",
 "track": "robotics",
 "order": 19,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Fetch the bottle. If the door is shut, open it. If the battery is low, go charge.",
 "byte": "A behaviour tree is checked over and over, so priorities can change at any moment.",
 "teaser": "Next stop: Jacobians, relating joint speeds to hand speed.",
 "explain": "how behaviour trees organise a robot's decisions",
 "sources": [
  {
   "title": "BehaviorTree.CPP documentation",
   "url": "https://www.behaviortree.dev/"
  }
 ],
 "glossary": [
  {
   "term": "Tick",
   "def": "A signal that asks a node to do or check something."
  },
  {
   "term": "Fallback",
   "def": "A node that tries children until one succeeds."
  }
 ],
 "quiz": [
  {
   "q": "Which node suits \"try the door handle, if that fails push, if that fails ask for help\"?",
   "options": [
    "Sequence",
    "Timer",
    "Fallback"
   ],
   "answer": 2,
   "why": "It moves to the next option when one fails."
  },
  {
   "q": "What can a node report besides success and failure?",
   "options": [
    "Running",
    "Sleeping for ever",
    "Deleted"
   ],
   "answer": 0,
   "why": "Long actions report running until they finish."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A sequence has three steps and the second fails. What happens to the third?",
    "options": [
     "It runs anyway",
     "It is not run",
     "The first runs backwards"
    ],
    "answer": 1,
    "why": "A sequence stops at the first failure."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A robot must choose what to do as the world changes. A tangle of `if` statements grows unmanageable, and large **state machines** can need arrows from every state to every other. **Behaviour trees** are one tidy alternative, used by Nav2 and many games.

{{predict}}

## Ticks and answers

The tree is **ticked** from the root many times a second. Each node answers **success**, **failure** or **running**.

## The building blocks

- **Action** nodes do things: drive, grab.
- **Condition** nodes check things: battery ok?
- **Sequence**: run children in order, stop at the first failure. It means "and then".
- **Fallback** (or selector): try children until one succeeds. It means "or else".
- **Decorators**: modify a child, for instance retry three times.

```
Fallback
  Sequence
    BatteryLow?
    GoToCharger
  Sequence
    FindBottle
    BringBottle
```

If the battery is low, charging wins. Otherwise the first branch fails at once and the robot fetches. ==Order from left to right expresses priority==.

## Why people like it

Branches are self contained, so you can add "avoid the cat" without rewiring everything. The same action can be reused in several places, and the tree can be drawn and read by teammates.

## Things to watch

- Actions must return quickly with **running** rather than blocking the tick.
- Decide what happens when a running action is interrupted: stop the motors cleanly.
- Share data through a clear mechanism, often called a blackboard, and do not let it become a junk drawer.

## Reading a failure

When the robot does something odd, log which node was running on each tick. Because the tree is explicit, the log reads like a short story: checked battery, found it low, started driving to charge. That is much easier to follow than guessing which of many flags was set.

## Choosing

For three simple states, a state machine is clearer. When behaviours multiply and priorities matter, a tree scales better. ==Pick the structure your team can still read in six months==.
