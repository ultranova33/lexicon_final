---
{
 "title": "Many robots, one building",
 "topic": "Robot fleets",
 "slug": "robot-fleets",
 "track": "robotics",
 "order": 25,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Two delivery robots meet head on in a narrow corridor. Who backs off?",
 "byte": "Robots from different makers need a shared way to negotiate the same space.",
 "teaser": "That is the end of the robotics line. Try a revision round.",
 "explain": "what changes when many robots must share a space",
 "sources": [
  {
   "title": "Programming multiple robots with ROS 2: RMF core",
   "url": "https://osrf.github.io/ros2multirobotbook/rmf-core.html"
  }
 ],
 "glossary": [
  {
   "term": "Fleet",
   "def": "A group of robots managed together."
  },
  {
   "term": "Deadlock",
   "def": "Each waits for another, so none moves."
  }
 ],
 "quiz": [
  {
   "q": "What does task allocation decide?",
   "options": [
    "The paint colour",
    "The sensor wiring",
    "Which robot does which job"
   ],
   "answer": 2,
   "why": "It considers position, battery and capability."
  },
  {
   "q": "Why plan with time as well as space?",
   "options": [
    "Two paths may cross at different moments safely",
    "To make maps larger",
    "Robots cannot move otherwise"
   ],
   "answer": 0,
   "why": "Conflicts happen only when robots are in the same place at the same time."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two robots each wait for the other to leave a narrow aisle. This is",
    "options": [
     "Odometry",
     "A deadlock",
     "Calibration"
    ],
    "answer": 1,
    "why": "Neither can proceed without a rule to break the tie."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

One robot has to avoid walls and people. Twenty robots also have to avoid **each other**, share lifts and chargers, and split the work.

{{predict}}

## The new problems

- **Task allocation**: which robot takes which job, given position, battery and abilities.
- **Traffic management**: stopping conflicts in aisles and at crossings.
- **Shared resources**: doors, lifts, charging docks.
- **Deadlock**: a circle of robots each waiting for the next.

## Central or distributed

A **central** manager sees everything and can plan well, but is a single point of failure and depends on the network. **Distributed** robots negotiate among themselves, which scales and survives outages better but is harder to reason about. Many systems mix the two.

## Space and time

Reserve a path segment for a time window. Two routes may cross harmlessly if one robot passes first. ==Coordination is about who is where, and when==.

## Open-RMF

**Open-RMF** (Robotics Middleware Framework), built on ROS 2, helps fleets from different vendors share a building. Each fleet connects through an adapter that reports its robots' positions and intended paths. A traffic system looks for conflicts and has the parties negotiate, and it can work with doors and lifts.

## Design for failure

A robot will lose Wi-Fi, get blocked or run flat in the worst place. Decide:

- how others treat a silent robot,
- how it behaves when it cannot reach the manager,
- who is told, and how a person takes over.

## Simulate the crowd

Problems such as congestion appear only with numbers. Simulate many robots and peak demand before buying them.

==More robots do not always mean more work done==. Past a point they spend their time getting out of each other's way, and measuring throughput as you add them will show where that point is.
