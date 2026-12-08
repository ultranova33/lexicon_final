---
{
 "title": "How joint speeds become hand speed",
 "topic": "Jacobians and singularities",
 "slug": "jacobians-and-singularities",
 "track": "robotics",
 "order": 20,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Turn one joint a little. Which way, and how fast, does the hand move?",
 "byte": "Near a singularity a tiny hand motion can demand enormous joint speeds.",
 "teaser": "Next stop: launch files and recordings in ROS 2.",
 "explain": "what the Jacobian says about a robot arm's motion",
 "sources": [
  {
   "title": "Modern Robotics (Northwestern)",
   "url": "https://hades.mech.northwestern.edu/index.php/Modern_Robotics"
  }
 ],
 "glossary": [
  {
   "term": "Jacobian",
   "def": "A matrix mapping joint velocities to end effector velocity."
  },
  {
   "term": "Singularity",
   "def": "A pose where the arm loses a direction of motion."
  }
 ],
 "quiz": [
  {
   "q": "The Jacobian's values depend on",
   "options": [
    "The current joint positions",
    "Only the robot's colour",
    "The time of day"
   ],
   "answer": 0,
   "why": "The same joint motion has a different effect in a different pose."
  },
  {
   "q": "What else can the transposed Jacobian relate?",
   "options": [
    "Images to sound",
    "Forces at the hand to joint torques",
    "Voltage to colour"
   ],
   "answer": 1,
   "why": "It is used for force control."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An arm is fully stretched. Can it move its hand further outward by turning joints?",
    "options": [
     "Yes, very easily",
     "Only if switched off",
     "No, that direction is lost"
    ],
    "answer": 2,
    "why": "This is a singular pose."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Kinematics gives the position of the hand from the joint angles. Often you also need **velocities**: if the joints turn at these speeds, how does the hand move?

{{predict}}

## The relationship

```
hand_velocity = J(q) * joint_velocity
```

`J(q)` is the **Jacobian**. Each column answers: if only this joint moves, which way does the hand go? Because it depends on the pose `q`, it must be recomputed as the arm moves.

## A tiny example

Picture a single link of length 1 m rotating at 1 radian per second. Its tip moves at 1 m per second, sideways to the link. Add more joints and each contributes its own arrow; the hand velocity is their sum.

## Going backwards

To move the hand in a straight line, invert the relationship to find joint speeds. Arms with spare joints have many solutions, so a **pseudoinverse** picks one, and the spare freedom can be used to keep elbows away from obstacles.

## Singularities

In some poses the columns stop covering all directions, for instance with the arm straight. Close to such a pose, the inverse asks for huge joint speeds to achieve a small hand motion.

Remedies: plan around them, slow down, or use a **damped** inverse that accepts a little error to stay calm.

==Check how close you are to a singularity before commanding Cartesian motion==.

## Forces too

The same matrix, transposed, turns a force at the hand into the torques each joint must supply:

```
torques = transpose(J) * force
```

That is useful for pushing gently on a surface or for estimating contact from motor currents.

==One matrix links joint space and the space you actually care about==. Try computing it for the two link arm by hand and then check it numerically by nudging a joint.
