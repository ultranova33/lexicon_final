---
{
 "title": "How a model keeps score",
 "topic": "Loss functions",
 "slug": "loss-functions",
 "track": "ml",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A model guesses 40 lakh. The flat sold for 50. How wrong is that, exactly?",
 "byte": "Training means nudging the numbers so the loss goes down.",
 "teaser": "Next stop: feature engineering.",
 "explain": "how the choice of loss function shapes what a model learns",
 "sources": [
  {
   "title": "Google: linear regression loss",
   "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/loss"
  }
 ],
 "glossary": [
  {
   "term": "Loss",
   "def": "A number measuring how wrong predictions are."
  },
  {
   "term": "Outlier",
   "def": "A value far from the rest."
  }
 ],
 "quiz": [
  {
   "q": "Which loss is usual for classifying into categories?",
   "options": [
    "Mean squared distance on a map",
    "Cross entropy",
    "File size"
   ],
   "answer": 1,
   "why": "It punishes confident wrong answers heavily."
  },
  {
   "q": "What does training try to do with the loss?",
   "options": [
    "Make it as large as possible",
    "Keep it constant",
    "Make it smaller"
   ],
   "answer": 2,
   "why": "Lower loss means predictions closer to the answers."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "One flat price in your data is typed with an extra zero. Which loss is disturbed more?",
    "options": [
     "Mean squared error",
     "Mean absolute error",
     "Both exactly equally"
    ],
    "answer": 0,
    "why": "Squaring makes a huge miss count enormously."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A model cannot improve without knowing how wrong it is. A **loss function** turns predictions and true answers into one number to be minimised.

{{predict}}

## For numbers

**Mean absolute error (MAE)** averages the size of each miss. **Mean squared error (MSE)** averages the squares of the misses.

Miss by 2 and squared error counts 4. Miss by 10 and it counts 100. ==Squared error punishes big mistakes far more==, which helps if big mistakes are truly costly and hurts if your data has typing errors.

**Huber loss** behaves like squared error for small misses and absolute error for large ones.

## For categories

A classifier usually outputs probabilities. **Cross entropy** looks at the probability given to the correct class:

```
loss = -log(p_correct)
```

Predict 0.9 for the right class and the loss is small. Predict 0.01 and it is large. Being confidently wrong is expensive.

## Loss is not the business goal

You train on the loss because it can be optimised smoothly. You judge success with measures people care about, such as recall, revenue or complaints. These can disagree, so check both.

==A model learns what you score, not what you meant==. If missing a fraud costs a hundred times more than a false alarm, give that class more weight or move the decision threshold.

## Reading the curves

Plot training loss and validation loss over time.

- Both high and flat: the model is too simple or not learning.
- Training falls while validation rises: overfitting.
- Loss jumps around or becomes `nan`: the learning rate is often too high, or the data has bad values.

## Start simple

Compare against a dumb baseline, such as always predicting the average. If your clever model cannot beat it, something is wrong with the data, the features or the code.
