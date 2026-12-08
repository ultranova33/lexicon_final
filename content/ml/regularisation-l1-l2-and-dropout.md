---
{
 "title": "Keeping models humble",
 "topic": "Regularisation: L1, L2 and dropout",
 "slug": "regularisation-l1-l2-and-dropout",
 "track": "ml",
 "order": 4,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your model leans hugely on one odd feature. How do you discourage that?",
 "byte": "L1 regularisation can switch features off completely.",
 "teaser": "Next stop: linear and logistic regression.",
 "explain": "how L1, L2 and dropout reduce overfitting",
 "sources": [
  {
   "title": "scikit-learn: Linear models",
   "url": "https://scikit-learn.org/stable/modules/linear_model.html"
  },
  {
   "title": "PyTorch docs: Dropout",
   "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Weight",
   "def": "A number saying how much an input affects the output."
  }
 ],
 "quiz": [
  {
   "q": "Dropout is applied",
   "options": [
    "To the dataset file",
    "Only after deployment",
    "During training, not during normal prediction"
   ],
   "answer": 2,
   "why": "At prediction time the full network is used."
  },
  {
   "q": "Making the penalty very large tends to cause",
   "options": [
    "Overfitting",
    "No change",
    "Underfitting"
   ],
   "answer": 2,
   "why": "The model is pushed to be too simple."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You have 1000 features and suspect only a few matter. Which penalty can zero out the rest?",
    "options": [
     "L1",
     "L2",
     "Neither"
    ],
    "answer": 0,
    "why": "L1 tends to produce exact zeros."
   }
  }
 ],
 "checked": false
}
---

An overfitting model often uses very large weights to chase individual points. **Regularisation** adds a cost for complexity.

## Think of a luggage limit

You can pack anything, but each extra kilo costs money. You then bring only what is worth its weight.

## L2, also called ridge

Add the sum of squared weights to the loss. Large weights are punished strongly, so all weights shrink, ==usually without reaching exactly zero==.

## L1, also called lasso

Add the sum of absolute weights. This pushes some weights ==exactly to zero==, which selects features for you.

```
loss = error + lam * sum(w ** 2)    # L2
loss = error + lam * sum(abs(w))    # L1
```

{{predict}}

**Elastic net** combines both.

## The strength

The value often called lambda or alpha decides how hard to penalise. Zero means no regularisation. Too much and the model ignores real patterns. ==Choose it with the validation set.== In scikit-learn's `LogisticRegression`, the setting `C` is the inverse: a smaller C means stronger regularisation.

Scale your features first, or the penalty treats a feature in metres very differently from one in millimetres.

## Dropout

For neural networks: during each training step, randomly switch off a share of units. The network cannot rely on any single path. Frameworks scale the values so that nothing special is needed at prediction time, as long as you switch to evaluation mode.

## Also helpful

**Early stopping** halts training when validation error stops improving. **Data augmentation** creates varied copies, such as flipped images.

## Try it

Fit `Ridge` and `Lasso` on a dataset with many features and print the coefficients for several alpha values. Count the zeros in each.

## What it cannot do

Regularisation does not repair bad data. If labels are wrong or a leaked column gives the answer away, a penalty on weights will not save the result.

## A common slip

Forgetting `model.eval()` in PyTorch leaves dropout active during prediction, so ==the same input gives different outputs==. If your results wobble, check that first.
