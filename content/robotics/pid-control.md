---
{
 "title": "The small loop that keeps robots steady",
 "topic": "PID control",
 "slug": "pid-control",
 "track": "robotics",
 "order": 7,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Tell a motor to reach 100 and it stops at 92, or shoots to 120. Why?",
 "byte": "Three terms look at the error now, the error over time and how fast it is changing.",
 "teaser": "Next stop: motion planning, deciding where the robot should go at all.",
 "explain": "what the P, I and D terms of a controller do",
 "sources": [
  {
   "title": "Wikipedia: PID controller",
   "url": "https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller"
  }
 ],
 "glossary": [
  {
   "term": "Setpoint",
   "def": "The value you want."
  },
  {
   "term": "Overshoot",
   "def": "Going past the target before settling."
  }
 ],
 "quiz": [
  {
   "q": "Which term removes a lasting steady error?",
   "options": [
    "Derivative",
    "Proportional only",
    "Integral"
   ],
   "answer": 2,
   "why": "It keeps growing while any error remains."
  },
  {
   "q": "What does the derivative term mainly do?",
   "options": [
    "Damps the motion and reduces overshoot",
    "Increases the target",
    "Reads the sensor"
   ],
   "answer": 0,
   "why": "It resists fast changes in the error."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You use only the proportional term to hold an arm against gravity. Where does it settle?",
    "options": [
     "Exactly on the target",
     "A little below the target",
     "Far above the target"
    ],
    "answer": 1,
    "why": "It needs some error left over to keep producing the holding force."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **feedback loop** measures what happened, compares it with what you wanted and corrects. The most widely used version is **PID**.

```
error  = setpoint - measured
output = Kp*error + Ki*sum_of_error*dt + Kd*change_in_error/dt
```

## Three jobs

- **Proportional**: push in proportion to the error. Bigger `Kp` reacts harder, and too big makes it oscillate.
- **Integral**: add up past error. It removes the stubborn gap that friction or gravity leaves behind.
- **Derivative**: look at how fast the error is changing and ease off early. It acts like a brake.

{{predict}}

==P handles the present, I remembers the past, D anticipates what comes next==.

## Tuning by hand

A common starting routine:

1. Set `Ki` and `Kd` to zero.
2. Raise `Kp` until it responds briskly and starts to wobble, then back off.
3. Add `Kd` to calm the overshoot.
4. Add a little `Ki` to close any remaining gap.

Change one number at a time and plot the response. Guessing without a plot wastes an afternoon.

## Traps in real hardware

- **Integral windup**: while the motor is already at full power, the integral keeps growing, then causes a huge overshoot. Limit it.
- **Noisy readings**: the derivative magnifies noise, so filter it.
- **Uneven timing**: run the loop at a steady rate, because the maths assumes a known `dt`.

## A feel for it

Imagine parking a car at a line. P presses harder the further away you are. D tells you to ease off because the line is coming up fast. I notices you have stopped a little short on a slope and adds just enough extra push to finish the job.

## Where you see it

Drones holding level, cruise control in cars and ovens holding temperature all use some form of PID. ==It works without a detailed model of the machine, which is why engineers reach for it first==. Fast, highly coupled systems may need more advanced control on top.
