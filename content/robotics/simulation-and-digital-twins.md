---
{
 "title": "Crash a thousand robots before lunch",
 "topic": "Simulation and digital twins",
 "slug": "simulation-and-digital-twins",
 "track": "robotics",
 "order": 13,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A bug in a real arm can break a gearbox. In a simulator, you press reset.",
 "byte": "Simulators can run many copies of a robot at once, far beyond what a lab could afford.",
 "teaser": "Next stop: the embedded hardware that runs the real thing.",
 "explain": "what simulators are good for and where they mislead",
 "sources": [
  {
   "title": "Gazebo: getting started",
   "url": "https://gazebosim.org/docs/latest/getstarted/"
  },
  {
   "title": "MuJoCo overview",
   "url": "https://mujoco.readthedocs.io/en/stable/overview.html"
  }
 ],
 "glossary": [
  {
   "term": "Physics engine",
   "def": "Software that computes motion, contact and forces."
  },
  {
   "term": "URDF",
   "def": "A file format describing a robot's links and joints."
  }
 ],
 "quiz": [
  {
   "q": "What is the reality gap?",
   "options": [
    "The space between two robots",
    "A missing cable",
    "The difference between simulated and real behaviour"
   ],
   "answer": 2,
   "why": "No model captures everything."
  },
  {
   "q": "What makes a digital twin different from a plain simulation?",
   "options": [
    "It is kept in step with a real system using live data",
    "It has nicer graphics only",
    "It needs no model"
   ],
   "answer": 0,
   "why": "The twin mirrors a particular physical thing."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your controller works perfectly in simulation. On the real robot it oscillates. A likely cause?",
    "options": [
     "Real motors are always faster",
     "The simulator left out delay, friction or flex",
     "Simulators cannot run controllers"
    ],
    "answer": 1,
    "why": "Details missing from the model show up on hardware."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **simulator** gives your robot code a pretend world with gravity, collisions and sensors. You can test dangerous cases, repeat the exact same run and work before the hardware arrives.

## Common choices

- **Gazebo** is widely used with ROS and good for mobile robots and sensors.
- **MuJoCo** is fast and accurate for joints and contact, popular in control and learning research.
- **NVIDIA Isaac Sim** offers realistic rendering and GPU acceleration, useful for training vision and learning systems. It needs a strong graphics card.

Robots are usually described in a model file such as **URDF**, with link sizes, masses and joints.

{{predict}}

## The reality gap

Simulated floors are perfectly flat, sensors are too clean and messages arrive on time. Real life is not so polite. ==A pass in simulation is necessary evidence, not proof that the real robot will behave==.

Teams narrow the gap by adding noise and delay, measuring real masses and friction, and using **domain randomisation**: changing physics and lighting on every run so the software cannot rely on one exact world.

## Digital twins

A **digital twin** is a model tied to one specific real machine and updated with its data. A factory might compare the twin's expected motor current with the real one and spot wear early.

## What to test there first

Try the cases you would never risk for real: a sensor that suddenly returns nothing, a person stepping into the path, a low battery halfway through a task. Because the simulator can replay the same scene exactly, you can fix the bug and confirm it is gone.

## A sensible workflow

Test in simulation, then on hardware with low speed and an emergency stop within reach, then raise speed gradually. ==Keep the same software interfaces in both worlds==, so moving across means changing a few launch settings, not rewriting code.
