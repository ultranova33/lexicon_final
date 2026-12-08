---
{
 "title": "A floor plan made of squares",
 "topic": "Occupancy grids and costmaps",
 "slug": "occupancy-grids-and-costmaps",
 "track": "robotics",
 "order": 16,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "To a robot, your room is a sheet of graph paper. What goes in each square?",
 "byte": "Obstacles are puffed up on the map so the robot keeps its distance.",
 "teaser": "Next stop: Nav2, which drives using these maps.",
 "explain": "how occupancy grids and costmaps describe where a robot may go",
 "sources": [
  {
   "title": "Nav2 documentation",
   "url": "https://docs.nav2.org/"
  }
 ],
 "glossary": [
  {
   "term": "Occupancy grid",
   "def": "A map of cells marked free, occupied or unknown."
  },
  {
   "term": "Inflation",
   "def": "Adding cost around obstacles."
  }
 ],
 "quiz": [
  {
   "q": "What does an unknown cell mean?",
   "options": [
    "It is certainly free",
    "It is certainly a wall",
    "No information about it yet"
   ],
   "answer": 2,
   "why": "Sensors have not observed it."
  },
  {
   "q": "Why keep a separate local costmap?",
   "options": [
    "To react to nearby things that change",
    "To store passwords",
    "To make the map prettier"
   ],
   "answer": 0,
   "why": "It updates quickly from live sensors around the robot."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A map treats the robot as a single point and plans right beside a wall. What happens in reality?",
    "options": [
     "The wall moves",
     "The robot's body hits the wall",
     "Nothing, robots have no width"
    ],
    "answer": 1,
    "why": "The body has size, so obstacles must be inflated."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Before a robot can plan a route, it needs the world in a form a program can search.

{{predict}}

## Occupancy grid

Divide the floor into small cells, perhaps 5 cm square. Each is **free**, **occupied** or **unknown**, often stored as a probability that gets updated as the sensors keep looking.

A LiDAR beam that travels 3 m before bouncing tells you two things: the cells it passed through are probably free, and the cell where it stopped is probably occupied.

## Resolution

Small cells show narrow gaps but cost memory and time. Large cells are quick and may seal up a doorway. Choose to suit the robot and the space.

## Costmaps

Free or blocked is too crude for driving. A **costmap** gives each cell a cost:

- Obstacle cells are forbidden.
- Cells within the robot's radius of an obstacle are effectively forbidden too.
- Further out, the cost fades.

This puffing up is called **inflation**. ==Inflating obstacles lets a planner treat the robot as a point and still keep its body clear==. The planner then naturally prefers the middle of a corridor.

## Global and local

The **global** costmap covers the whole known map for route planning. The **local** costmap is a small moving window built from live data, for dodging a chair or a person that was not there before.

## Common troubles

- Inflation too large: the robot refuses to enter a doorway it could fit through.
- Too small: it clips corners.
- Old obstacles that never clear: ghosts that block the path.
- Sensor mounted so it misses table tops or glass.

==A flat map cannot show what the sensor never sees==, so check what height your LiDAR scans at.

## See it

Open RViz while a robot drives and display both costmaps. Watching the coloured halos change explains most odd behaviour at a glance.
