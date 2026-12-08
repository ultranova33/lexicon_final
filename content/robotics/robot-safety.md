---
{
 "title": "Working next to something strong",
 "topic": "Robot safety",
 "slug": "robot-safety",
 "track": "robotics",
 "order": 23,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A robot arm does not know that is your hand. Who makes sure it cannot hurt you?",
 "byte": "Safety comes from layers, and the last one should not depend on clever software.",
 "teaser": "Next stop: drone flight control.",
 "explain": "the basic ideas that keep people safe around robots",
 "sources": [
  {
   "title": "ISO: industrial robot safety standard",
   "url": "https://www.iso.org/standard/73933.html"
  }
 ],
 "glossary": [
  {
   "term": "Risk assessment",
   "def": "Listing hazards, how bad and how likely, and how to reduce them."
  },
  {
   "term": "Cobot",
   "def": "A robot designed for collaborative work near people."
  }
 ],
 "quiz": [
  {
   "q": "Is a collaborative robot automatically safe in every use?",
   "options": [
    "No, the whole application must be assessed",
    "Yes, always",
    "Only if painted yellow"
   ],
   "answer": 0,
   "why": "A gentle arm holding a knife is not gentle."
  },
  {
   "q": "What is the best first way to deal with a hazard?",
   "options": [
    "Put up a joke sign",
    "Design it out",
    "Ignore it"
   ],
   "answer": 1,
   "why": "Warnings and training come after design and guarding."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Where should an emergency stop act?",
    "options": [
     "Through a chat message",
     "Only through the Wi-Fi app",
     "Directly on power or a safety rated circuit"
    ],
    "answer": 2,
    "why": "It must work even if the main software has failed."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Robots move heavy things quickly and do exactly what they are told, including the wrong thing.

{{predict}}

## Standards

Industrial robot safety is covered by international standards, notably the **ISO 10218** series, with further guidance for collaborative operation. Laws and site rules apply too. If you build for real use, read the current editions and get qualified help.

## Risk assessment

For every task, ask:

1. What could hurt someone? Crushing, trapping, impact, sharp tools, electricity, dropped loads.
2. How severe and how likely?
3. How can the risk be reduced?

Reduce in this order: ==remove the hazard by design, then guard against it, and only then rely on warnings and training==.

## Common protections

- Fences and interlocked doors that stop motion when opened.
- Light curtains and area scanners.
- Speed and force limits.
- Emergency stop buttons within reach.
- A safe state on power or signal loss, such as brakes that engage.

Safety functions use hardware and software designed and certified for the purpose. An ordinary program on a laptop is not one.

## Collaborative does not mean harmless

A **cobot** limits force and speed, but the gripper, the object it holds and nearby fixed surfaces change the risk. Assess the whole setup, not only the arm.

## Review after changes

A risk assessment describes one setup. A new gripper, a faster speed, a moved table or a new task can all change the answer. Revisit it whenever something changes, and record near misses, since they are free warnings about what could happen next time.

## In your own lab

- Know how to stop the robot before you start it.
- Test new code at low speed.
- Stay outside the reach envelope.
- Never disable a protection to save time.
- Treat batteries with respect: damaged lithium cells can catch fire.

==Assume the software will one day do something unexpected== and make sure that day ends with only a surprised face.
