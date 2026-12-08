---
{
 "title": "Memorising is not learning",
 "topic": "Overfitting and the bias variance tradeoff",
 "slug": "overfitting-and-the-bias-variance-tradeoff",
 "track": "ml",
 "order": 3,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Training accuracy keeps rising while test accuracy falls. What is the model doing?",
 "byte": "A model that explains every point in your training data is usually explaining noise too.",
 "teaser": "Next stop: regularisation.",
 "explain": "how to recognise underfitting and overfitting",
 "sources": [
  {
   "title": "scikit-learn: Underfitting vs overfitting",
   "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Generalisation",
   "def": "Doing well on data the model has not seen."
  }
 ],
 "quiz": [
  {
   "q": "High bias usually looks like",
   "options": [
    "Perfect training results",
    "Poor results on both training and validation",
    "No predictions"
   ],
   "answer": 1,
   "why": "The model is too simple."
  },
  {
   "q": "A common cure for overfitting is",
   "options": [
    "Testing on training data",
    "A more complex model",
    "More training data"
   ],
   "answer": 2,
   "why": "It becomes harder to memorise."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Training error is very low and validation error is high. This suggests",
    "options": [
     "Underfitting",
     "Overfitting",
     "A perfect model"
    ],
    "answer": 1,
    "why": "The model fits training quirks that do not carry over."
   }
  }
 ],
 "checked": false
}
---

The goal is not to be right about the data you have. It is to be right about data you have not seen yet.

## Think of two students

One memorised last year's papers word for word. Another only learned one formula and applies it everywhere. Both struggle in a fresh exam, for opposite reasons.

## Two failures

**Underfitting:** the model is too simple to capture the pattern. Training and validation errors are both high. This is **high bias**.

**Overfitting:** the model follows noise in the training data. Training error is low, validation error much higher. This is **high variance**: train on a different sample and you get a rather different model.

## The trade off

Making a model more flexible usually lowers bias and raises variance. ==The sweet spot is where validation error is lowest==, not where training error is.

{{predict}}

## Reading learning curves

Plot both errors as training data grows. A large lasting gap points to variance: more data or regularisation helps. Two high curves close together point to bias: more data will not help much, but better features or a richer model may.

## Cures for overfitting

More or more varied data, a simpler model, regularisation, early stopping, dropout in neural networks, and ensembles such as random forests.

## Try it

Fit polynomials of degree 1, 4 and 15 to a few noisy points from a curve with NumPy. Plot all three. Degree 1 misses the shape, degree 15 wiggles through every point, and the middle one behaves.

```
import numpy as np
x = np.linspace(0, 1, 20)
y = np.sin(2 * np.pi * x) + np.random.normal(0, 0.2, 20)
coeffs = np.polyfit(x, y, 4)
```

## A mistake to avoid

Celebrating a training score. Report the score on data the model has never seen, or say clearly that you do not have one.

## In practice

Very large neural networks can behave in ways this simple picture does not fully explain. Still, the habit holds: ==always compare training and validation performance== before deciding what to change.
