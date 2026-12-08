---
{
 "title": "Why two nodes can ignore each other",
 "topic": "Quality of service in ROS 2",
 "slug": "quality-of-service-in-ros-2",
 "track": "robotics",
 "order": 22,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Both nodes use the same topic name. Nothing arrives. No error either.",
 "byte": "A subscriber demanding reliability will not connect to a publisher that only offers best effort.",
 "teaser": "Next stop: robot safety.",
 "explain": "how ROS 2 quality of service settings affect delivery",
 "sources": [
  {
   "title": "ROS 2 docs: quality of service settings",
   "url": "https://docs.ros.org/en/humble/Concepts/Intermediate/About-Quality-of-Service-Settings.html"
  }
 ],
 "glossary": [
  {
   "term": "Reliability",
   "def": "Whether lost messages are resent."
  },
  {
   "term": "Durability",
   "def": "Whether late subscribers get earlier messages."
  }
 ],
 "quiz": [
  {
   "q": "For a fast camera stream on weak Wi-Fi, which is often preferred?",
   "options": [
    "Resending every lost frame for ever",
    "No subscriber",
    "Best effort"
   ],
   "answer": 2,
   "why": "A newer frame is worth more than an old one."
  },
  {
   "q": "What does history depth control?",
   "options": [
    "How many messages are queued",
    "The age of the robot",
    "The map's height"
   ],
   "answer": 0,
   "why": "Old ones are dropped when the queue is full."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A publisher sends the map once. A node started later never receives it. Which setting helps?",
    "options": [
     "A faster processor",
     "Transient local durability on both sides",
     "A shorter topic name"
    ],
    "answer": 1,
    "why": "The publisher then keeps the last messages for late joiners."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

ROS 2 lets each publisher and subscriber state **how** messages should be delivered. These are **quality of service (QoS)** settings.

{{predict}}

## The main knobs

- **Reliability**: *reliable* resends what is lost; *best effort* sends once.
- **Durability**: *volatile* gives only new messages; *transient local* keeps recent ones for late subscribers.
- **History and depth**: how many messages to queue.
- **Deadline** and **liveliness**: to notice when a source goes quiet.

## Compatibility

The publisher offers, the subscriber requests. If the request is stricter than the offer, they do not connect:

- best effort publisher with reliable subscriber: no data
- volatile publisher with transient local subscriber: no data

==Matching names is not enough, the QoS settings must also be compatible==.

## Find the mismatch

```
ros2 topic info /scan --verbose
```

This lists each end with its settings. It is the first thing to run when a topic exists and nothing arrives.

## Sensible choices

- Sensor streams: best effort, small queue. Fresh beats complete.
- Commands that matter: reliable.
- Maps and static descriptions: reliable and transient local.

ROS 2 includes ready made profiles, such as the sensor data profile, which save guessing.

## Wireless trouble

Reliable delivery of large messages over a poor link can pile up resends and delay everything. Best effort, compression or lower rates may behave far better.

## An analogy

Think of the difference between a live radio broadcast and a registered letter. The broadcast carries on whether or not you caught every word. The letter is chased until it arrives. A notice pinned to a board, read by whoever walks past later, is the third kind: transient local.

## Write it down

Note the chosen settings for each topic in your project, so a new teammate does not have to discover them by trial and error.

## Safety note

QoS can report a missed deadline, but it does not stop your robot by itself. ==Write the code that reacts when messages stop arriving==, for example zeroing the wheel speed if no command has come for half a second.
