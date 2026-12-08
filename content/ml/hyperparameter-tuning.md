---
{
 "title": "Turning the knobs properly",
 "topic": "Hyperparameter tuning",
 "slug": "hyperparameter-tuning",
 "track": "ml",
 "order": 20,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "How deep should the tree be? How fast should it learn? The data will not just tell you.",
 "byte": "Random search often finds good settings with far fewer tries than a full grid.",
 "teaser": "Next stop: ROC curves and thresholds.",
 "explain": "how to tune hyperparameters without fooling yourself",
 "sources": [
  {
   "title": "scikit-learn: tuning hyperparameters",
   "url": "https://scikit-learn.org/stable/modules/grid_search.html"
  }
 ],
 "glossary": [
  {
   "term": "Hyperparameter",
   "def": "A setting chosen before training, not learned from data."
  },
  {
   "term": "Cross validation",
   "def": "Training and testing on several different splits of the data."
  }
 ],
 "quiz": [
  {
   "q": "Which is a hyperparameter of a random forest?",
   "options": [
    "Number of trees",
    "The split values learned inside a tree",
    "The labels"
   ],
   "answer": 0,
   "why": "You choose it before training."
  },
  {
   "q": "What does cross validation reduce?",
   "options": [
    "The size of the dataset for ever",
    "Dependence on one lucky split",
    "The need for labels"
   ],
   "answer": 1,
   "why": "It averages performance across folds."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You try 200 settings and keep the best score on the test set. What is that score now?",
    "options": [
     "A perfectly fair estimate",
     "Always too low",
     "Optimistic, because you chose using the test set"
    ],
    "answer": 2,
    "why": "The test set influenced the choice."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A model learns its **parameters**, such as weights. **Hyperparameters** are chosen by you beforehand: tree depth, learning rate, strength of regularisation.

{{predict}}

## Search methods

- **Grid search** tries every combination from lists you give. Simple, and it grows explosively.
- **Random search** samples combinations. When only a few settings matter much, it explores them better for the same budget.
- **Bayesian optimisation** uses earlier results to choose what to try next, helpful when each trial is expensive.

## Judge fairly

Keep three roles separate:

1. **Training** data fits the model.
2. **Validation** data, or cross validation, chooses settings.
3. **Test** data is used once, at the end.

==The moment you choose based on the test set, it stops being a test==.

```
search = RandomizedSearchCV(model, params, n_iter=30, cv=5)
search.fit(X_train, y_train)
print(search.best_params_)
```

With time series, split by time so the model never learns from the future.

## Spend effort wisely

Start with default settings to get a baseline. Tune the two or three that matter most. Search learning rates and regularisation on a log scale, since 0.001, 0.01 and 0.1 differ more meaningfully than 0.1, 0.11 and 0.12.

**Early stopping** halts training when the validation score stops improving, which saves time and curbs overfitting.

## Keep notes

Record settings, data version, score and random seed for each run. Otherwise last week's best result becomes a legend nobody can reproduce.

## A budget you can state

Decide the number of trials before starting, for example thirty, and look at how the best score improved over them. If it flattened after ten, you learned that this model is not very sensitive, and you can move on without guilt.

## Know when to stop

If twenty more trials improve the third decimal, your time is better spent on data. ==Better features and cleaner labels usually beat endless tuning==. Also check the spread across folds: a gain smaller than that noise is not a real gain.
