---
{
 "title": "Staying in the air",
 "topic": "Drone flight control",
 "slug": "drone-flight-control",
 "track": "robotics",
 "order": 24,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A quadcopter is unstable by nature. What corrects it hundreds of times a second?",
 "byte": "A drone moves sideways by tilting, because its propellers only push one way.",
 "teaser": "Next stop: robot fleets.",
 "explain": "how a flight controller stabilises and steers a drone",
 "sources": [
  {
   "title": "PX4 documentation",
   "url": "https://docs.px4.io/main/en/"
  }
 ],
 "glossary": [
  {
   "term": "Attitude",
   "def": "Orientation: roll, pitch and yaw."
  },
  {
   "term": "Autopilot",
   "def": "The software and hardware that fly the vehicle."
  }
 ],
 "quiz": [
  {
   "q": "Which sensor is essential for keeping the drone level?",
   "options": [
    "A microphone",
    "The IMU",
    "A keyboard"
   ],
   "answer": 1,
   "why": "It measures rotation rate and acceleration very quickly."
  },
  {
   "q": "Why should the innermost control loop be fastest?",
   "options": [
    "To drain the battery",
    "So the map loads",
    "Rotation changes quickly and needs rapid correction"
   ],
   "answer": 2,
   "why": "Outer loops rely on the inner one behaving."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A quadcopter needs to move forward. What does it do first?",
    "options": [
     "Tilts forward",
     "Turns off two motors completely",
     "Adds a wheel"
    ],
    "answer": 0,
    "why": "Tilting points part of the thrust horizontally."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A quadcopter has four motors and no wings to keep it steady. Without constant correction it flips within moments.

{{predict}}

## Four motors, four controls

Changing motor speeds gives:

- **Throttle**: all faster or slower, to climb or descend.
- **Roll** and **pitch**: more on one side than the other.
- **Yaw**: speed up the pair spinning one way and slow the other.

To travel, the drone **tilts**, so part of its thrust pushes sideways.

## Loops inside loops

A typical autopilot nests its controllers:

1. **Position** loop decides the wanted velocity.
2. **Velocity** loop decides the wanted tilt.
3. **Attitude** loop decides the wanted rotation rate.
4. **Rate** loop decides motor outputs.

==Inner loops run fastest, outer loops steer them==. These are often PID controllers.

## Knowing where it is

An estimator, commonly a Kalman filter, fuses the IMU, barometer, magnetometer and satellite positioning. Indoors, cameras or range sensors stand in for satellites.

## PX4

**PX4** is an open source autopilot that runs on flight controller boards. A companion computer can send it higher level goals, while PX4 keeps handling stabilisation. It offers simulation, so you can crash virtually first.

## Failsafes

Decide what happens on lost radio link, low battery or poor position estimate: hover, return or land. Test those settings before you need them.

## Why tuning matters

If the rate loop is too gentle, the drone feels mushy and wobbles in wind. Too aggressive, and it buzzes and heats the motors. Start from the settings recommended for your frame, change a little at a time and review the flight log after each test instead of trusting how it looked from the ground.

## Fly responsibly

- Remove propellers while testing on the bench.
- Fly in open space away from people.
- Learn your local rules; in India drone operations are regulated by the aviation authority.
- Treat lithium batteries carefully.

==Most crashes start before take-off==, with an unchecked compass, a loose propeller or a half charged battery. A short checklist is worth more than a clever algorithm.
