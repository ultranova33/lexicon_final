---
{
 "title": "Planning for an arm with many joints",
 "topic": "Arm planning with MoveIt",
 "slug": "arm-planning-with-moveit",
 "track": "robotics",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Pick up the cup without hitting the shelf. Seven joints, endless options.",
 "byte": "MoveIt checks every candidate motion against a model of the robot and its surroundings.",
 "teaser": "Next stop: behaviour trees, for deciding what to do when.",
 "explain": "how MoveIt plans arm motions that avoid collisions",
 "sources": [
  {
   "title": "MoveIt documentation",
   "url": "https://moveit.picknik.ai/"
  }
 ],
 "glossary": [
  {
   "term": "Planning scene",
   "def": "MoveIt's model of the robot and the obstacles around it."
  },
  {
   "term": "SRDF",
   "def": "Extra semantic information about a robot, such as joint groups."
  }
 ],
 "quiz": [
  {
   "q": "What does inverse kinematics provide in this pipeline?",
   "options": [
    "The room temperature",
    "Joint angles for a wanted gripper pose",
    "A longer cable"
   ],
   "answer": 1,
   "why": "The planner works with joint positions."
  },
  {
   "q": "A planned path still needs what before execution?",
   "options": [
    "A new colour",
    "A printout",
    "Timing within speed and acceleration limits"
   ],
   "answer": 2,
   "why": "That step is time parameterisation."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A new box is placed on the table, but the planning scene does not know. What can happen?",
    "options": [
     "The arm plans straight through it",
     "The arm refuses to move at all",
     "The box is deleted"
    ],
    "answer": 0,
    "why": "Planning avoids only what is in the model."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**MoveIt** is a widely used framework for robot arm manipulation in ROS. You say where the gripper should go; it works out how the whole arm gets there.

{{predict}}

## What you provide

- A **URDF** describing links, joints and shapes.
- An **SRDF** naming groups such as "arm" and "gripper", and pairs of links that need not be checked against each other.
- Joint limits and a controller that can execute trajectories.

A setup assistant helps generate much of this configuration.

## The pipeline

1. Receive a goal pose or joint target.
2. Solve **inverse kinematics**.
3. Use a **motion planner**, often sampling based, to find a collision free path.
4. Add **timing** so speeds and accelerations stay within limits.
5. Send the trajectory to the controller.

## The planning scene

MoveIt keeps a model of the robot and obstacles, added by your code or built from depth sensors. ==It can only avoid what it knows about==. When the gripper picks up an object, attach it in the scene, or the planner will forget the arm is now longer.

## Why results vary

Sampling planners use randomness, so two runs can give different paths, some oddly roundabout. Set constraints, such as keep the cup upright, or ask for simpler straight line moves near objects.

## When planning fails

- Is the goal reachable?
- Is the start state already in collision?
- Are the collision shapes too fat?
- Are joint limits wrong?

Visualising the scene usually answers these quickly.

## Start in the viewer

Before touching hardware, drag the goal marker around in RViz, plan and watch the preview. Add a box between start and goal and see the path bend around it. Ten minutes of this shows what the planner knows and what it does not.

## Safety

A valid plan is only valid for the model. People move, calibration drifts and cables snag. Run new motions slowly, watch with a finger near the stop button and ==never assume the planner knows a person is there==.
