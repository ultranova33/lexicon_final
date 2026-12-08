---
{
 "title": "Steering with two wheels, and why distance drifts",
 "topic": "Wheeled robots and odometry",
 "slug": "wheeled-robots-and-odometry",
 "track": "robotics",
 "order": 10,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "No steering wheel, just two motors. How does it turn?",
 "byte": "A tiny error in wheel size can put a robot well off course after a long drive.",
 "teaser": "Next stop: ROS 2, the software that connects all these parts.",
 "explain": "how wheel speeds set a robot's motion and why odometry drifts",
 "sources": [
  {
   "title": "Fusybots: differential drive kinematics on a real robot",
   "url": "https://www.fusybots.com/post/solving-differential-drive-kinematics-and-implementing-it-on-a-custom-mobile-robot"
  }
 ],
 "glossary": [
  {
   "term": "Wheelbase width",
   "def": "The distance between the left and right wheels."
  },
  {
   "term": "Dead reckoning",
   "def": "Estimating position by adding up movements."
  }
 ],
 "quiz": [
  {
   "q": "In a differential drive, equal wheel speeds in one direction give",
   "options": [
    "A sharp turn",
    "Sideways motion",
    "Straight motion"
   ],
   "answer": 2,
   "why": "There is no speed difference to cause rotation."
  },
  {
   "q": "Which wheels allow a robot to slide sideways?",
   "options": [
    "Mecanum wheels",
    "Car style steering",
    "Two fixed wheels"
   ],
   "answer": 0,
   "why": "Their angled rollers combine to push in any direction."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The left wheel turns forward and the right wheel turns backward at equal speed. What does the robot do?",
    "options": [
     "Drives straight",
     "Spins on the spot",
     "Stays still"
    ],
    "answer": 1,
    "why": "The centre does not move, but the body rotates."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

The simplest mobile robot has two driven wheels and a small free caster. It is called a **differential drive**, and it steers by running the wheels at different speeds.

## The two equations

With wheel speeds `vl` and `vr`, and distance `w` between the wheels:

```
forward_speed = (vr + vl) / 2
turn_rate     = (vr - vl) / w
```

==The average of the wheel speeds moves you, the difference turns you==.

{{predict}}

To drive a chosen speed and turn rate, you solve these backwards to get each wheel's speed. That is what your motor controller receives.

## Other layouts

- **Ackermann steering** is how cars work: front wheels angle, and the car cannot turn on the spot.
- **Mecanum** and **omni wheels** have rollers that let the robot move sideways. Handy in tight spaces, but more slip and less efficient.

A differential drive cannot move sideways at all. To get there it must turn, drive, then turn again.

## Odometry and drift

**Odometry** counts encoder ticks to work out how far each wheel rolled, then adds those small moves into a position. It is cheap and updates quickly.

But slipping, bumps, uneven wheel sizes and a slightly wrong value of `w` all introduce error. A small heading error is the worst, because every later metre is driven in the wrong direction. ==Odometry is good for short distances and drifts without bound over long ones==, so robots correct it with an IMU, LiDAR or cameras.

## A quick number

Suppose the heading is wrong by just two degrees. After driving ten metres in a straight line, the robot ends up about 35 centimetres to one side of where it thinks it is. After a few more turns and corridors, that is enough to miss a doorway completely.

## Try it

Command your robot to drive a square and return to the start. The gap you measure is your odometry error, and a neat way to calibrate wheel radius and width.
