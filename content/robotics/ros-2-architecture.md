---
{
 "title": "How ROS 2 lets robot parts talk",
 "topic": "ROS 2 architecture",
 "slug": "ros-2-architecture",
 "track": "robotics",
 "order": 11,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Camera, motors, planner, maps. One giant program, or many small ones?",
 "byte": "ROS 2 is not an operating system. It is the plumbing between a robot's programs.",
 "teaser": "Next stop: robot vision, turning pixels and points into objects.",
 "explain": "when to use topics, services and actions in ROS 2",
 "sources": [
  {
   "title": "ROS 2 docs: basic concepts",
   "url": "https://docs.ros.org/en/humble/Concepts/Basic.html"
  },
  {
   "title": "ROS 2 docs: about TF2",
   "url": "https://docs.ros.org/en/humble/Concepts/Intermediate/About-Tf2.html"
  }
 ],
 "glossary": [
  {
   "term": "Node",
   "def": "One program doing one job."
  },
  {
   "term": "DDS",
   "def": "The messaging standard ROS 2 uses underneath."
  }
 ],
 "quiz": [
  {
   "q": "A camera publishing images continuously should use",
   "options": [
    "A topic",
    "A service",
    "A parameter"
   ],
   "answer": 0,
   "why": "Topics stream data to any number of subscribers."
  },
  {
   "q": "What does TF2 keep track of?",
   "options": [
    "User passwords",
    "Coordinate frames over time",
    "Battery chemistry"
   ],
   "answer": 1,
   "why": "It answers where one frame is relative to another."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You want to send a robot to the kitchen, see progress and be able to cancel. Which fits?",
    "options": [
     "A topic",
     "A service",
     "An action"
    ],
    "answer": 2,
    "why": "Actions are built for long tasks with feedback and cancelling."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**ROS 2**, the Robot Operating System, is a set of libraries and tools for building robot software out of small cooperating programs. Despite the name, it runs on top of an operating system such as Linux.

## Nodes

Each **node** does one job: read the LiDAR, plan a path, drive the motors. A crash or rewrite in one need not take down the rest, and you can swap a real sensor node for a simulated one.

## Three ways to talk

- **Topics**: a stream. Publishers send, subscribers listen, and neither needs to know the other. Good for sensor data.
- **Services**: a request and one reply. Good for quick questions like "reset the map".
- **Actions**: a goal, progress updates and a final result, with the option to cancel. Good for "drive to the door".

{{predict}}

==Stream with topics, ask with services, run long jobs with actions==.

## Underneath

ROS 2 passes messages using **DDS**, a middleware standard where programs discover each other without a central master. You can set **quality of service**: for example, drop old camera frames but never lose a command. A common beginner puzzle is two nodes that never hear each other because their quality settings do not match.

## TF2

A robot has many coordinate frames: map, base, wheels, camera. **TF2** stores them as a tree with timestamps, so you can ask where the cup was, seen from the base, at the moment the picture was taken.

## Why teams like it

Because nodes only agree on message types, one person can improve the planner while another works on the camera driver. You can also record live messages to a file with `ros2 bag` and replay them later, so a bug seen once in the corridor can be studied calmly at your desk.

## Get your hands dirty

Install ROS 2, run the demo talker and listener, then explore with:

```
ros2 node list
ros2 topic list
ros2 topic echo /chatter
```

==Being able to inspect live messages is one of the best debugging tools ROS gives you==.
