---
{
 "title": "Drawing the map while finding yourself on it",
 "topic": "SLAM",
 "slug": "slam",
 "track": "robotics",
 "order": 9,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "To know where you are you need a map. To make a map you need to know where you are.",
 "byte": "Recognising a place you have seen before can straighten out a whole drifting map.",
 "teaser": "Next stop: wheeled robots, and why their sense of distance slowly drifts.",
 "explain": "how SLAM builds a map and tracks the robot together",
 "sources": [
  {
   "title": "SLAM: the core of robotic autonomy",
   "url": "https://dilipkumar.medium.com/slam-simultaneous-localization-and-mapping-the-core-of-robotic-autonomy-582048002e64"
  },
  {
   "title": "GeeksforGeeks: simultaneous localization and mapping",
   "url": "https://www.geeksforgeeks.org/machine-learning/simultaneous-localization-and-mapping/"
  }
 ],
 "glossary": [
  {
   "term": "Landmark",
   "def": "A feature that can be recognised again."
  },
  {
   "term": "Loop closure",
   "def": "Detecting a return to a previously visited place."
  }
 ],
 "quiz": [
  {
   "q": "What makes SLAM hard?",
   "options": [
    "Robots have no sensors",
    "Position and map must be estimated together",
    "Maps cannot be stored"
   ],
   "answer": 1,
   "why": "Errors in one feed into the other."
  },
  {
   "q": "ORB-SLAM mainly relies on",
   "options": [
    "A laser rangefinder only",
    "GPS only",
    "Visual features from a camera"
   ],
   "answer": 2,
   "why": "ORB is a type of fast image feature."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A robot drives a full circle round a building. Its map shows the start and end 2 m apart. What fixes this best?",
    "options": [
     "Recognising the starting place and correcting the whole path",
     "Deleting the map",
     "Driving faster"
    ],
    "answer": 0,
    "why": "That recognition is loop closure, and it spreads the correction back along the route."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A robot vacuum enters a home it has never seen. It has to work out the floor plan and its own place in it at the same time. That is **SLAM**, Simultaneous Localization and Mapping.

## The cycle

1. Estimate movement, from wheels, IMU or images.
2. Look around and find features or walls.
3. Match them with what is already in the map.
4. Correct both the robot's position and the map.

Small errors pile up with every step, so a long corridor slowly bends in the map.

{{predict}}

## Closing the loop

When the robot recognises somewhere it has been, it learns that two points on its path are the same place. An optimiser then adjusts the whole history to agree. Many systems store this as a **pose graph**: positions are nodes, measurements between them are springs, and the solver finds the most relaxed arrangement. ==Loop closure is what removes accumulated drift==.

## Two common flavours

- **LiDAR SLAM** lines up laser scans. It gives accurate geometry and works in the dark, but long featureless corridors confuse it.
- **Visual SLAM**, such as **ORB-SLAM**, tracks distinctive points across camera images. Cameras are cheap and detailed, but blank walls, blur and poor light cause trouble. A single camera also cannot tell true scale by itself.

## Mapping versus localising

Once a good map exists, many robots stop building it and only locate themselves within it. That is cheaper and more stable. SLAM is switched back on when the space changes a lot, such as a warehouse whose shelves have been moved around.

## Where it is used

Warehouse robots, vacuum cleaners, AR headsets and some self-driving systems all use forms of SLAM.

The risk to respect: a **false loop closure**, where two similar looking places are treated as one, can fold the map badly. ==A wrong match is worse than a missed one==, so good systems verify matches carefully before accepting them.
