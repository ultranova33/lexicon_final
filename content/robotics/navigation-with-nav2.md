---
{
 "title": "The navigation stack, off the shelf",
 "topic": "Navigation with Nav2",
 "slug": "navigation-with-nav2",
 "track": "robotics",
 "order": 17,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Going to the kitchen sounds simple. How many programs does it take?",
 "byte": "Nav2 splits driving into planning, following and recovering when stuck.",
 "teaser": "Next stop: MoveIt, the equivalent for robot arms.",
 "explain": "what the main parts of Nav2 do",
 "sources": [
  {
   "title": "Nav2 documentation",
   "url": "https://docs.nav2.org/"
  }
 ],
 "glossary": [
  {
   "term": "Global planner",
   "def": "Finds a route across the map."
  },
  {
   "term": "Controller",
   "def": "Produces velocity commands that follow the route."
  }
 ],
 "quiz": [
  {
   "q": "What are recovery behaviours for?",
   "options": [
    "Getting unstuck, for example by backing up or turning",
    "Charging the robot",
    "Recording video"
   ],
   "answer": 0,
   "why": "They try something when normal driving fails."
  },
  {
   "q": "What coordinates the order of planning, following and recovery in Nav2?",
   "options": [
    "A spreadsheet",
    "A behaviour tree",
    "The camera lens"
   ],
   "answer": 1,
   "why": "The tree can be changed to alter behaviour."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A person stands in the planned path. Which part must react first?",
    "options": [
     "The battery charger",
     "The map file on disk",
     "The controller using the local costmap"
    ],
    "answer": 2,
    "why": "It works with live nearby data at a high rate."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**Nav2** is the standard navigation system in ROS 2. You give it a goal pose on a map, and it drives a mobile robot there.

{{predict}}

## What it needs

- A map, from SLAM or a saved file.
- **Localisation**, an estimate of where the robot is, commonly with a particle filter called AMCL.
- Correct **TF2 frames**: map, odom, base and sensors.
- Sensor data and a robot that accepts velocity commands.

==Most first-day problems are missing or wrong transforms==, so check those before tuning anything.

## The parts

- **Planner server**: computes a path across the global costmap.
- **Controller server**: follows it, sending velocity commands many times a second while avoiding nearby obstacles.
- **Behaviour server**: spins, backs up or waits when stuck.
- **Behaviour tree navigator**: decides what runs when.

Each can use different **plugins**, so you can swap the planner or controller to suit a car like robot or a round one.

## The action interface

Sending a goal is a ROS 2 action: you get feedback such as distance remaining, you can cancel, and you learn whether it succeeded.

## Tuning

Start with the robot's true footprint and honest limits on speed and acceleration. Then adjust inflation and controller settings, one at a time. Record a run, so you can compare before and after.

## A first run

The usual route is to try the tutorial robot in simulation before your own. Once goals work there, swap in your own description and sensors one at a time. When something breaks, you know it was the last thing you changed.

## Testing

Run it in simulation first. In RViz, set the initial pose, then click a goal. Watch the global path, the local costmap and the commanded velocity.

If the robot wiggles, hesitates at doors or circles its goal, each symptom points to a particular part: localisation, costmap or controller. ==Find which layer is unhappy before changing numbers==.

Keep a physical stop within reach on real hardware, however good the simulation looked.
