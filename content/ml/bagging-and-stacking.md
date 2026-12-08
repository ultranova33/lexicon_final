---
{
 "title": "Many models, one answer",
 "topic": "Bagging and stacking",
 "slug": "bagging-and-stacking",
 "track": "ml",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "One expert can be wrong. Would a hundred slightly different ones do better?",
 "byte": "Averaging many unstable models smooths out their individual mistakes.",
 "teaser": "Next stop: time series forecasting.",
 "explain": "how bagging, boosting and stacking differ",
 "sources": [
  {
   "title": "Machine Learning Mastery: boosting, bagging and stacking explained",
   "url": "https://machinelearningmastery.com/demystifying-ensemble-methods-boosting-bagging-and-stacking-explained/"
  }
 ],
 "glossary": [
  {
   "term": "Ensemble",
   "def": "Several models whose outputs are combined."
  },
  {
   "term": "Bootstrap sample",
   "def": "A sample drawn with replacement from the data."
  }
 ],
 "quiz": [
  {
   "q": "What does bagging mainly reduce?",
   "options": [
    "The number of rows",
    "The number of classes",
    "Variance"
   ],
   "answer": 2,
   "why": "Averaging steadies models that react strongly to the data."
  },
  {
   "q": "In stacking, what combines the base models?",
   "options": [
    "Another model",
    "A coin toss",
    "The file system"
   ],
   "answer": 0,
   "why": "It learns how much to trust each one."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Ten identical models trained identically are averaged. How much does this help?",
    "options": [
     "Ten times better",
     "Not at all",
     "It always doubles accuracy"
    ],
    "answer": 1,
    "why": "Combining only helps when models make different mistakes."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

An **ensemble** combines several models. It works when their errors differ, so that mistakes partly cancel.

{{predict}}

## Bagging

**Bootstrap aggregating** trains many copies of a model, each on a random sample of the data drawn with replacement. Their predictions are averaged or voted on. The models train independently, so it runs in parallel.

A **random forest** is bagged decision trees with an extra twist: each split considers only a random handful of features, which makes the trees even less alike.

==Bagging steadies models that overfit==, such as deep trees.

## Boosting

Boosting trains models one after another, each concentrating on what the previous ones got wrong. It mainly reduces bias, and gradient boosting is very strong on tabular data. Push it too far and it fits the noise.

## Stacking

Train different kinds of model, say a forest, a linear model and a nearest neighbour model. Then train a **meta model** that takes their predictions as inputs and learns how to blend them.

The important detail: the meta model must learn from predictions made on data each base model did **not** train on, produced through cross validation. Otherwise it trusts whichever model memorised best.

```
StackingClassifier(estimators=models, final_estimator=LogisticRegression(), cv=5)
```

## The costs

More models mean slower predictions, more memory, harder explanations and more to maintain. A 0.2 per cent gain may win a competition and lose in a product.

## Picture a quiz team

Ten people who read the same single book will miss the same questions. A team with different reading habits covers more ground. Ensembles gain from that variety, which is why random samples, random features and different model families all appear in these methods.

## In practice

Try a single good model first. A random forest or gradient boosting is already an ensemble and often enough. ==Add layers only when the measured gain pays for the complexity==.
