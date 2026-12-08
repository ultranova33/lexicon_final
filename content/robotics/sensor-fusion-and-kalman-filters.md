---
{
 "title": "Guessing well from noisy sensors",
 "topic": "Sensor fusion and Kalman filters",
 "slug": "sensor-fusion-and-kalman-filters",
 "track": "robotics",
 "order": 6,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your encoder says 2.0 metres. Your LiDAR says 1.8. Which one do you believe?",
 "byte": "A Kalman filter trusts whichever source is less uncertain right now, and says how sure it is.",
 "teaser": "Next stop: PID control, acting on the estimate you now have.",
 "explain": "how a Kalman filter blends prediction and measurement",
 "sources": [
  {
   "title": "Introduction to robotics state estimation",
   "url": "https://dilipkumar.medium.com/introduction-to-robotics-state-estimation-57197aaeb0f9"
  }
 ],
 "glossary": [
  {
   "term": "State",
   "def": "The quantities you want to know, such as position and speed."
  },
  {
   "term": "Variance",
   "def": "A measure of how uncertain a value is."
  }
 ],
 "quiz": [
  {
   "q": "What are the two steps of a Kalman filter?",
   "options": [
    "Sort and search",
    "Predict and update",
    "Map and reduce"
   ],
   "answer": 1,
   "why": "It guesses forward with a model, then corrects with a measurement."
  },
  {
   "q": "Which method handles several separate guesses about position?",
   "options": [
    "Basic Kalman filter",
    "PID controller",
    "Particle filter"
   ],
   "answer": 2,
   "why": "Many samples can represent more than one likely place."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A sensor suddenly becomes very noisy. What should a good filter do?",
    "options": [
     "Rely on it less and on the prediction more",
     "Rely on it more",
     "Ignore the prediction"
    ],
    "answer": 0,
    "why": "Higher measurement noise lowers the weight given to that reading."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Every sensor is a bit wrong, and so is every prediction. **State estimation** is the art of combining them into one best guess.

## Predict, then correct

A **Kalman filter** runs a loop:

1. **Predict.** Use a model of motion: I was here, moving at this speed, so now I should be there. Uncertainty grows.
2. **Update.** A measurement arrives. Move the guess towards it. Uncertainty shrinks.

How far it moves is set by the **Kalman gain**. In one dimension:

```
gain     = prediction_var / (prediction_var + sensor_var)
estimate = prediction + gain * (reading - prediction)
```

==The less you trust the prediction compared with the sensor, the closer the estimate moves to the reading==.

{{predict}}

## A worked number

The prediction says 2.0 m with variance 4. The sensor says 1.8 m with variance 1. The gain is 4 / 5 = 0.8, so the estimate is `2.0 + 0.8 * (1.8 - 2.0) = 1.84` m. It sits nearer the more reliable source.

## When the world is not linear

The basic filter assumes straight-line (linear) relationships and bell-shaped noise. Robots turn, so their maths is curved.

- The **Extended Kalman Filter (EKF)** approximates the curve with a straight line around the current guess. It is a workhorse in navigation.
- A **particle filter** keeps hundreds of possible states, scores each against the sensors and keeps the likely ones. It can say "I am in one of these two identical corridors".

## Where you have already met it

Your phone blends satellite position with its motion sensors, so the blue dot keeps moving sensibly in a short tunnel. Drones blend gyroscope and accelerometer readings to stay level. In both cases no single sensor would be good enough, but together they are.

## The hidden work

The filter needs honest noise values. Claim a sensor is perfect and the estimate will jump with every glitch. Claim it is awful and the robot ignores real corrections. ==Tuning the noise settings often matters as much as the algorithm==.
