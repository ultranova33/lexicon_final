---
{
 "title": "Giving the model better clues",
 "topic": "Feature engineering",
 "slug": "feature-engineering",
 "track": "ml",
 "order": 19,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A timestamp is a long number. Is it a Sunday night or a Monday morning?",
 "byte": "A good new column can help more than a fancier algorithm.",
 "teaser": "Next stop: hyperparameter tuning.",
 "explain": "how to turn raw data into useful features",
 "sources": [
  {
   "title": "scikit-learn: preprocessing data",
   "url": "https://scikit-learn.org/stable/modules/preprocessing.html"
  }
 ],
 "glossary": [
  {
   "term": "Feature",
   "def": "An input value the model uses."
  },
  {
   "term": "Leakage",
   "def": "Information in training that will not be available at prediction time."
  }
 ],
 "quiz": [
  {
   "q": "How can an hour of day be encoded so 23 and 0 are close?",
   "options": [
    "As a name",
    "By deleting it",
    "With sine and cosine"
   ],
   "answer": 2,
   "why": "The two values place hours around a circle."
  },
  {
   "q": "When should scaling statistics be computed?",
   "options": [
    "From the training data only",
    "From the test data",
    "From both together"
   ],
   "answer": 0,
   "why": "Otherwise information about the test set leaks in."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You predict whether an order will be cancelled and use the column cancellation_reason. What is wrong?",
    "options": [
     "It is too short",
     "It is only known after the outcome",
     "Nothing, it is the best feature"
    ],
    "answer": 1,
    "why": "That is leakage: the score looks superb and fails in real use."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Models see only what you give them. **Feature engineering** is shaping raw data so the pattern is easier to find.

{{predict}}

## Examples

- From a timestamp: hour, day of week, is it a holiday, days since last purchase.
- From two numbers: a ratio, such as price per square foot.
- From text: length, key words or an embedding.
- From history: orders in the last 30 days.

==Think about what a sensible person would look at to decide, then compute that==.

## Cycles

Hour 23 and hour 0 are neighbours, but as numbers they are far apart. Encoding them as a point on a circle, using sine and cosine, keeps them close.

## Categories

City names must become numbers. One hot encoding makes one column per city. With thousands of values that explodes, so group rare ones or use a learned representation.

## The big trap: leakage

**Leakage** happens when a feature contains information you would not have at the moment of prediction. The model scores brilliantly in testing and disappoints in production.

Ask of every column: ==would I truly know this at the time I must predict?==

Also compute averages, scales and encodings from training data only, then apply them to the rest. A pipeline object helps do this correctly every time:

```
model = make_pipeline(StandardScaler(), LogisticRegression())
```

## Same code in production

If features are computed one way in a notebook and another way in the live service, predictions drift. Share one function for both.

## Test your ideas

Add one feature, measure on validation data and keep it only if it helps. More columns bring more noise, cost and chances to break. Knowledge of the problem is your advantage: talk to someone who does the work the model is meant to predict.
