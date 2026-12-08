---
{
 "title": "From joint angles to fingertip, and back",
 "topic": "Forward and inverse kinematics",
 "slug": "forward-and-inverse-kinematics",
 "track": "robotics",
 "order": 2,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Moving each joint is easy. Putting the fingertip exactly there is the hard part.",
 "byte": "Forward kinematics has one answer. Inverse kinematics may have none, two or endlessly many.",
 "teaser": "Next stop: dynamics, because moving a joint also takes force.",
 "explain": "the difference between forward and inverse kinematics",
 "sources": [
  {
   "title": "Learning inverse kinematics, part 1: forward kinematics",
   "url": "https://medium.com/@tug61992/fluids-blog-02-learning-inverse-kinematics-part-1-forward-kinematics-d19379daed59"
  }
 ],
 "glossary": [
  {
   "term": "End effector",
   "def": "The tool at the end of the arm, such as a gripper."
  },
  {
   "term": "Singularity",
   "def": "A pose where the arm loses the ability to move in some direction."
  }
 ],
 "quiz": [
  {
   "q": "Forward kinematics takes joint angles and gives",
   "options": [
    "The pose of the end effector",
    "The motor current",
    "The map of the room"
   ],
   "answer": 0,
   "why": "It is a straight calculation through the chain of links."
  },
  {
   "q": "What do Denavit-Hartenberg parameters do?",
   "options": [
    "Tune the motors",
    "Describe each link and joint with four numbers",
    "Compress camera images"
   ],
   "answer": 1,
   "why": "They give a standard recipe for building each joint's transform."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A flat two-link arm needs to touch a point well within reach. How many elbow positions can do it?",
    "options": [
     "Exactly one",
     "None",
     "Usually two, elbow up or elbow down"
    ],
    "answer": 2,
    "why": "The two links form a triangle that can be mirrored."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Pick up your phone. You did not think about your shoulder angle. Your brain solved a geometry problem backwards. Robots have to do it explicitly.

## Forward: angles in, pose out

**Forward kinematics** asks: given every joint angle, where is the end effector? Each joint contributes one transform, and you multiply them in order from the base outwards. ==Forward kinematics always has exactly one answer==.

For a flat arm with two links of lengths `a` and `b`:

```
x = a*cos(q1) + b*cos(q1+q2)
y = a*sin(q1) + b*sin(q1+q2)
```

Engineers often describe each link with **Denavit-Hartenberg parameters**: four numbers per joint that turn any arm into the same repeatable recipe.

{{predict}}

## Inverse: pose in, angles out

**Inverse kinematics** asks the useful question: which angles put the gripper there? This is much harder.

- The target may be out of reach, so there is no answer.
- Several poses may work, so you have to choose.
- An arm with seven joints can often reach one pose in endless ways.

Simple arm designs allow a formula. Others are solved numerically: guess, check the error, nudge the joints in the direction that shrinks it, and repeat. That nudge is computed with the **Jacobian**, a matrix linking joint speeds to gripper speed.

## Where it gets awkward

When the arm is stretched fully straight, it cannot move further outward no matter how the joints turn. Near such **singularities**, a small gripper movement can demand enormous joint speeds. ==Good controllers stay away from singularities or damp their response near them==.

## In practice

You rarely write this from scratch. Libraries such as MoveIt take a robot description file and a target pose and return joint angles. Knowing what happens inside helps when the solver says no solution and you need to work out why.
