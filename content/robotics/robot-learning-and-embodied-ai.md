---
{
 "title": "Teaching robots instead of scripting them",
 "topic": "Robot learning and embodied AI",
 "slug": "robot-learning-and-embodied-ai",
 "track": "robotics",
 "order": 15,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Nobody can write the rules for folding every shirt. So how might a robot learn it?",
 "byte": "Some new models take a camera image and a sentence, and output robot actions.",
 "teaser": "That is the end of the robotics line. Revisit any stop you found hard.",
 "explain": "how robots learn from rewards, demonstrations and language",
 "sources": [
  {
   "title": "OpenVLA: an open vision-language-action model",
   "url": "https://openvla.github.io/"
  },
  {
   "title": "Domain randomisation for sim-to-real transfer (paper)",
   "url": "https://arxiv.org/abs/1703.06907"
  }
 ],
 "glossary": [
  {
   "term": "Policy",
   "def": "The rule mapping what the robot observes to what it does."
  },
  {
   "term": "VLA",
   "def": "A model that takes vision and language and outputs actions."
  }
 ],
 "quiz": [
  {
   "q": "Reinforcement learning is driven by",
   "options": [
    "Labelled photos only",
    "A reward signal",
    "Fixed if-else rules"
   ],
   "answer": 1,
   "why": "The policy improves by seeking more reward through trial and error."
  },
  {
   "q": "Why train in simulation first?",
   "options": [
    "Real robots cannot learn",
    "Simulation needs no model",
    "Trial and error is cheap and safe there"
   ],
   "answer": 2,
   "why": "Millions of attempts would wreck real hardware."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A robot learns only from perfect demonstrations. It drifts slightly into a situation never shown. What is likely?",
    "options": [
     "Its errors can build up",
     "It always recovers",
     "It asks a person automatically"
    ],
    "answer": 0,
    "why": "It never saw how to get back, so small mistakes compound."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Hand written rules work well on a factory line where nothing changes. Kitchens and rough ground change constantly, so researchers train a **policy** from data.

## Reinforcement learning

The robot tries actions and receives a **reward** for progress. Over a huge number of attempts it learns what works. This has produced impressive walking and hand manipulation. Design the reward carelessly and the robot finds a silly shortcut that scores well without doing the job.

Training usually happens in simulation. Moving the result to hardware is **sim-to-real transfer**, helped by randomising friction, mass and lighting so the policy copes with variety.

## Imitation learning

Here a person demonstrates, often by remote control, and the robot learns to copy. It can be quicker than designing rewards, but the quality and variety of demonstrations set the limit.

{{predict}}

==Reinforcement learning learns from rewards, imitation learning learns from examples==.

## Vision, language and action

**VLA models** are trained on images, instructions and robot movements together. You say "put the apple in the bowl" and the model outputs motions. They can handle some new objects and phrasings, building on knowledge from large vision and language models.

## What data costs

Text for language models can be collected from the web, but robot movements have to be recorded from real or simulated machines. That makes good data scarce and valuable. Shared datasets across many robot types are one way researchers are trying to close this gap, and it remains an open problem.

## Keeping it honest

These systems can fail in surprising ways, and a demo video rarely shows how often. Practical robots keep a classical safety layer underneath: speed limits, collision checks and an emergency stop. ==A learned policy suggests the motion, while safety limits stay in plain, testable code==.

If you want to start, train a small agent to balance a pole in a simulator before touching hardware.
