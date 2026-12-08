---
{
 "title": "How a robot feels and sees",
 "topic": "Robot sensors",
 "slug": "robot-sensors",
 "track": "robotics",
 "order": 5,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A robot knows nothing about the room until a sensor tells it. And sensors lie a little.",
 "byte": "A gyroscope is smooth but drifts. An accelerometer holds true over time but jitters.",
 "teaser": "Next stop: Kalman filters, which combine these imperfect readings.",
 "explain": "what common robot sensors measure and where they fail",
 "sources": [
  {
   "title": "SparkFun: accelerometer basics",
   "url": "https://learn.sparkfun.com/tutorials/accelerometer-basics/all"
  }
 ],
 "glossary": [
  {
   "term": "IMU",
   "def": "A unit combining accelerometers and gyroscopes, sometimes a magnetometer."
  },
  {
   "term": "Odometry",
   "def": "Estimating position from the robot's own motion."
  }
 ],
 "quiz": [
  {
   "q": "Which sensor measures distance with laser light?",
   "options": [
    "LiDAR",
    "Encoder",
    "Gyroscope"
   ],
   "answer": 0,
   "why": "It times reflected laser pulses or compares their phase."
  },
  {
   "q": "Why does position from an IMU alone drift quickly?",
   "options": [
    "IMUs only work outdoors",
    "Small errors add up when integrated twice",
    "They measure only temperature"
   ],
   "answer": 1,
   "why": "Acceleration to speed to position magnifies any bias."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A robot's wheels spin on a wet floor while it stays put. What will wheel encoders report?",
    "options": [
     "That it is stationary",
     "The floor is wet",
     "That the robot moved forward"
    ],
    "answer": 2,
    "why": "Encoders count wheel turns, not actual movement over the ground."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Sensors answer two questions: what is my own state, and what is around me?

## Sensing yourself

- **Wheel or joint encoders** count rotation. Accurate for the shaft, blind to slipping.
- An **IMU** measures acceleration and turning rate hundreds of times a second. Fast, but its small bias adds up into drift.

{{predict}}

## Sensing the world

- **Ultrasonic** sensors time a sound echo. Cheap and handy for near obstacles, but the wide beam is vague and soft or angled surfaces can return nothing.
- **LiDAR** measures distance with laser light across many directions, giving an accurate outline of the surroundings. Glass and mirrors confuse it.
- **Cameras** give rich detail such as colour and text, but a single camera does not measure depth directly.
- **RGB-D cameras** add a depth value to each pixel. Excellent indoors at short range, and many struggle in strong sunlight.

## No sensor is enough

==Every sensor has a way of being wrong, so robots carry several with different weaknesses==. A warehouse robot might use encoders for short movements, an IMU for turns and LiDAR to correct both against the walls.

## What to ask of a sensor

Check its **range**, **accuracy**, **update rate** and **delay**. A very accurate reading that arrives half a second late can be useless to a moving robot. Also give each reading a timestamp, so data from different sensors can be matched to the same moment.

## A first project

Mount an ultrasonic sensor on a small robot, print the readings and move your hand in front of it. You will see jumps and odd values. ==Filtering noisy readings is a normal part of the job, not a sign your sensor is broken==. A simple median of the last few values already helps a lot.
