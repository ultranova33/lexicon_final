---
{
 "title": "Getting from here to there without a crash",
 "topic": "Motion planning",
 "slug": "motion-planning",
 "track": "robotics",
 "order": 8,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A robot knows where it is and where to go. The sofa is in between.",
 "byte": "Some planners search a grid. Others throw random points and join them up.",
 "teaser": "Next stop: SLAM, for when there is no map to plan on yet.",
 "explain": "how robots find a path and turn it into smooth motion",
 "sources": [
  {
   "title": "Red Blob Games: introduction to A*",
   "url": "https://www.redblobgames.com/pathfinding/a-star/introduction.html"
  }
 ],
 "glossary": [
  {
   "term": "Heuristic",
   "def": "A quick estimate of the remaining cost."
  },
  {
   "term": "Configuration space",
   "def": "The space of all possible robot poses."
  }
 ],
 "quiz": [
  {
   "q": "Why use sampling planners such as RRT for robot arms?",
   "options": [
    "A grid over many joints becomes far too large",
    "Arms cannot move on grids at all",
    "They need no collision checks"
   ],
   "answer": 0,
   "why": "Seven joints means a seven dimensional space."
  },
  {
   "q": "What does RRT* add to RRT?",
   "options": [
    "It removes randomness",
    "It keeps rewiring to shorten paths",
    "It ignores obstacles"
   ],
   "answer": 1,
   "why": "With more samples its path approaches the best one."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A* uses a straight line estimate to the goal. Compared with Dijkstra on a map, it usually",
    "options": [
     "Explores more places",
     "Cannot find any path",
     "Explores fewer places"
    ],
    "answer": 2,
    "why": "The estimate steers the search towards the goal."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**Motion planning** finds a route from start to goal that hits nothing and that the robot can actually follow.

## Searching a grid

Chop the floor into cells, each free or blocked.

- **Dijkstra** spreads out from the start, always extending the cheapest path so far. It finds the shortest route but explores in all directions.
- **A*** adds a **heuristic**, an estimate of the distance still to go. ==A* with a heuristic that never overestimates still finds the shortest path, usually with much less searching==.

{{predict}}

## Sampling instead

A robot arm has many joints. A grid over all of them has billions of cells, so planners sample instead.

- **RRT** grows a tree: pick a random pose, step towards it from the nearest tree node, keep the step if it is collision free.
- **RRT*** also reconnects nearby nodes when that gives a shorter route.
- **PRM** first scatters many poses and links neighbours into a roadmap, then answers many queries on it.

==Sampling planners find workable paths in large spaces without mapping every possibility==. The paths can look jerky, and they may take a while to squeeze through narrow gaps.

## From path to trajectory

A path is a list of places. A **trajectory** also says when to be at each one. Sharp corners would demand impossible acceleration, so the path is smoothed with **splines**, curves that join gently, while respecting speed and acceleration limits.

## Which should you try first?

For a robot moving on a flat floor with a known map, start with A*. For an arm or anything with many joints, start with a sampling planner. Either way, draw the result on screen before running it on hardware, because a bad path is much easier to see than to debug from numbers.

## In real robots

Navigation usually has two layers: a global planner picks the route across the map, and a local planner reacts to people and boxes that were not on it. Plan with a safety margin around obstacles, because your robot is not a point.
