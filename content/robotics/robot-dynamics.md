---
{
 "title": "Why a robot arm needs more than geometry",
 "topic": "Robot dynamics",
 "slug": "robot-dynamics",
 "track": "robotics",
 "order": 3,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "The angles are right, yet the heavy arm sags and overshoots. What did we forget?",
 "byte": "The same joint needs very different torque when the arm is stretched out or tucked in.",
 "teaser": "Next stop: the motors and gears that actually deliver that torque.",
 "explain": "how forces and torques produce a robot's motion",
 "sources": [
  {
   "title": "MIT Underactuated Robotics: multibody dynamics",
   "url": "https://underactuated.mit.edu/multibody.html"
  }
 ],
 "glossary": [
  {
   "term": "Torque",
   "def": "A turning force."
  },
  {
   "term": "Inertia",
   "def": "Resistance to a change in motion."
  }
 ],
 "quiz": [
  {
   "q": "What does inverse dynamics compute?",
   "options": [
    "The position from joint angles",
    "The torques needed for a wanted motion",
    "The shape of the room"
   ],
   "answer": 1,
   "why": "Controllers use it to push the right amount in advance."
  },
  {
   "q": "Coriolis effects in an arm appear when",
   "options": [
    "The robot is switched off",
    "Only one joint is locked",
    "Joints move at the same time and affect each other"
   ],
   "answer": 2,
   "why": "The motion of one link creates forces felt at another."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You hold a bag close to your chest, then at arm's length. When does your shoulder work harder?",
    "options": [
     "At arm's length",
     "Close to the chest",
     "Both the same"
    ],
    "answer": 0,
    "why": "The weight acts further from the joint, so it needs more torque."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Kinematics describes motion without asking what causes it. **Dynamics** adds the cause: how much force or torque must each motor give to move the arm the way you want?

## The shape of the equation

For an arm, the equations of motion are usually written like this:

```
torque = M(q) * acc + C(q, vel) * vel + g(q)
```

- `M(q)` is the **mass matrix**, the inertia felt at each joint. It changes with the arm's pose `q`.
- `C` holds **Coriolis and centrifugal** terms, forces that appear because links are moving together.
- `g(q)` is **gravity**, which the motors fight even when the arm is still.

{{predict}}

==The torque a joint needs depends on the whole arm's pose and speed, not just on that joint==.

## Two ways to derive it

The **Newton-Euler** method applies force and torque balance link by link, sweeping outward to find speeds and back inward to find forces. It is fast and common in real controllers.

The **Lagrangian** method starts from energy: kinetic minus potential. You get the whole equation at once, which is tidy for analysis and small robots.

Both describe the same physics. Each link also needs its mass, centre of mass and **inertia tensor**, a 3 by 3 description of how hard it is to spin about different axes.

## Forward and inverse again

**Forward dynamics** takes torques and predicts motion. Simulators do this. **Inverse dynamics** takes the wanted motion and gives torques. Controllers do this.

## Why it matters

A controller that only reacts to error lags behind and sags under gravity. If it also predicts the needed torque and adds it in advance, called **feedforward**, the feedback part only has to clean up small mistakes. ==Compensating gravity and inertia lets a robot move quickly while staying accurate and gentle==.

Real arms also have friction and flexing that the neat equation leaves out, so measured behaviour never matches the model perfectly.
