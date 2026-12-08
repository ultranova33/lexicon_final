---
{
 "title": "Where is the cup, and according to whom?",
 "topic": "Coordinate frames and transforms",
 "slug": "coordinate-frames-and-transforms",
 "track": "robotics",
 "order": 1,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "The camera says the cup is 40 cm ahead. The arm asks: ahead of whom?",
 "byte": "A position means nothing until you say which frame it is measured from.",
 "teaser": "Next stop: kinematics, where these transforms get chained joint by joint.",
 "explain": "how robots convert positions from one frame to another",
 "sources": [
  {
   "title": "Robotics Center: coordinate frames and transforms",
   "url": "https://www.roboticscenter.ai/learn/robotics-library/coordinate-frames-transforms-robotics"
  },
  {
   "title": "Homogeneous transformations in robotics, a tutorial",
   "url": "https://medium.com/@idelossantosruiz/homogeneous-transformations-in-robotics-a-comprehensive-tutorial-with-examples-e36cd3709f41"
  }
 ],
 "glossary": [
  {
   "term": "Frame",
   "def": "An origin and a set of axes that positions are measured from."
  },
  {
   "term": "Pose",
   "def": "Position together with orientation."
  }
 ],
 "quiz": [
  {
   "q": "What does a homogeneous transformation matrix hold?",
   "options": [
    "Only a rotation",
    "Only a speed",
    "A rotation and a translation"
   ],
   "answer": 2,
   "why": "One 4 by 4 matrix packs both, so they can be applied together."
  },
  {
   "q": "Why are quaternions often preferred to Euler angles?",
   "options": [
    "They avoid gimbal lock",
    "They use only two numbers",
    "They are easier to read by eye"
   ],
   "answer": 0,
   "why": "Euler angles can lose a degree of freedom at certain orientations."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A camera on a robot's wrist sees a cup. The arm then moves. What happens to the cup's position in the camera frame?",
    "options": [
     "It stays the same",
     "It changes, although the cup did not move",
     "It becomes zero"
    ],
    "answer": 1,
    "why": "The camera frame moves with the wrist, so the same cup gets new numbers."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A robot arm has a camera, a base and a gripper. Each one measures the world from its own point of view. The camera might report a cup at 40 cm in front of it, but the motors need to know where that is from the base. ==Every position is relative to a coordinate frame==, and a lot of robotics is translating between them.

## Two things to describe

A **frame** is an origin plus three axes. To place one frame inside another you need a translation (how far it is shifted) and a rotation (how it is turned). Together they make a pose.

{{predict}}

## Ways to write a rotation

- A **rotation matrix** is 3 by 3 numbers. Easy to compute with, bulky to store.
- **Euler angles** are roll, pitch and yaw. Easy to picture, but at some orientations two axes line up and you lose a direction of control. This is gimbal lock.
- A **quaternion** uses four numbers. Harder to picture, but compact, smooth to interpolate and free of gimbal lock.

## One matrix for both

Robotics usually packs rotation `R` and translation `t` into a 4 by 4 matrix:

```
T = | R  t |
    | 0  1 |
```

The set of all such rigid motions is called SE(3). The payoff is that frames chain by multiplying:

```
base_T_cup = base_T_camera * camera_T_cup
```

Read the names: the inner `camera` pairs cancel, leaving the cup seen from the base. ==Chaining transforms is just matrix multiplication, and order matters==. Turning then moving lands you somewhere different from moving then turning.

## A habit that saves hours

Name variables with both frames, like `base_T_camera`. Most mysterious "the arm reaches to the wrong spot" bugs are a transform that is inverted or multiplied in the wrong order.

## In real systems

ROS 2 has a library called TF2 that keeps the whole tree of frames over time, so any part of the program can ask where one frame is relative to another.
