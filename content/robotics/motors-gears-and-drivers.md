---
{
 "title": "Choosing the muscle for a robot",
 "topic": "Motors, gears and drivers",
 "slug": "motors-gears-and-drivers",
 "track": "robotics",
 "order": 4,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A drone, a 3D printer and a robot arm all spin motors. Why not the same one?",
 "byte": "A gearbox trades speed for torque, which is why small motors can lift heavy arms.",
 "teaser": "Next stop: sensors, how the robot finds out what actually happened.",
 "explain": "when to use DC, BLDC, stepper and servo motors",
 "sources": [
  {
   "title": "SparkFun: motors and selecting the right one",
   "url": "https://learn.sparkfun.com/tutorials/motors-and-selecting-the-right-one/all"
  }
 ],
 "glossary": [
  {
   "term": "Backlash",
   "def": "The small free play between gear teeth."
  },
  {
   "term": "PWM",
   "def": "Rapid on and off switching that sets average power."
  }
 ],
 "quiz": [
  {
   "q": "Which motor is the usual choice for drone propellers?",
   "options": [
    "Stepper",
    "Hobby servo",
    "Brushless DC"
   ],
   "answer": 2,
   "why": "It gives high speed, efficiency and long life."
  },
  {
   "q": "A 10 to 1 gearbox ideally gives",
   "options": [
    "About 10 times the torque at a tenth of the speed",
    "10 times the speed and torque",
    "No change"
   ],
   "answer": 0,
   "why": "Power is not created, only traded, and some is lost as heat."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A stepper motor with no sensor is pushed harder than it can handle. What happens?",
    "options": [
     "It automatically corrects itself",
     "It skips steps and the controller does not know",
     "It spins faster"
    ],
    "answer": 1,
    "why": "Without feedback, the assumed position and the real one drift apart."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

An actuator turns electrical energy into movement. Picking the wrong one gives you a robot that is weak, jittery or very hot.

## The four you will meet

- **Brushed DC**: cheap and simple. Speed follows voltage. The brushes wear out.
- **Brushless DC (BLDC)**: electronics switch the current instead of brushes. Efficient, fast and durable, but needs a smarter driver.
- **Stepper**: moves in fixed small steps. Great for 3D printers, where loads are predictable.
- **Servo**: a motor plus a position sensor plus a control loop. You ask for an angle and it holds it.

==A servo checks its own position, a basic stepper just assumes it got there==.

{{predict}}

## Gears: trading speed for torque

Motors like to spin fast with little force. Robot joints want the opposite. A gearbox converts one into the other.

- **Planetary gears** are compact, strong and affordable, with some backlash.
- **Harmonic drives** (strain wave gears) give large reductions with almost no backlash, which is why many precise arms use them. They cost more.

==More reduction means more torque but less speed==, and usually a joint that is harder to push by hand.

## The driver in between

A microcontroller pin can supply only a tiny current. A **motor driver** takes its low power signal and switches the large current from the battery. Speed is commonly set with PWM, and an **H-bridge** circuit lets a brushed motor run in both directions.

## How to choose

Start with the load. Work out the torque and speed the joint needs, add a safety margin, then check that the motor can give it continuously, not only in a short burst. Stall current matters too: size the driver and wiring for the moment the motor is stuck.
