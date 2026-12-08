---
{
 "title": "Do not mark your own exam",
 "topic": "Train, validation and test splits",
 "slug": "train-validation-and-test-splits",
 "track": "ml",
 "order": 2,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "100% on your data, useless in real life. What did you test it on?",
 "byte": "Every time you tune a model using the test set, the test set gets a little less honest.",
 "teaser": "Next stop: overfitting and bias against variance.",
 "explain": "what each split is for and how leakage happens",
 "sources": [
  {
   "title": "scikit-learn: Cross validation",
   "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
  },
  {
   "title": "scikit-learn: Common pitfalls",
   "url": "https://scikit-learn.org/stable/common_pitfalls.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Data leakage",
   "def": "Information the model would not have in real use sneaking into training."
  }
 ],
 "quiz": [
  {
   "q": "The validation set is used to",
   "options": [
    "Report the final score only",
    "Store passwords",
    "Choose settings and compare models"
   ],
   "answer": 2,
   "why": "The test set is kept for the end."
  },
  {
   "q": "In 5 fold cross validation, each example is used for validation",
   "options": [
    "Five times",
    "Never",
    "Exactly once"
   ],
   "answer": 2,
   "why": "Each fold takes one turn."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You scale all the data using its mean, then split into train and test. Problem?",
    "options": [
     "The data is deleted",
     "Test information leaked into training",
     "None"
    ],
    "answer": 1,
    "why": "The mean included the test rows."
   }
  }
 ],
 "checked": false
}
---

A model that has seen the answers can simply remember them. To know how it will behave on new data, you must hold some back.

## Think of exam preparation

Practice questions to learn, mock tests to adjust your strategy, and a final exam you have never seen. If the final paper leaks, the mark means nothing.

## The three sets

- **Training:** the model learns from this.
- **Validation:** you compare models and tune settings.
- **Test:** ==used once, at the end==, for an honest estimate.

Something like 70, 15 and 15 percent is common, though large datasets can hold out much smaller fractions.

## Cross validation

With little data, split the training portion into k **folds**. Train on k minus one, validate on the remaining one, rotate, and average.

## Leakage

{{predict}}

Fit scalers, imputers and encoders ==on the training data only==, then apply them to the others. A pipeline does this for you:

```
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)
```

## Splitting wisely

For time based data, train on the past and test on the future. Shuffling would let the model peek ahead. If one patient or user has many rows, keep them all in one split. For rare classes, use **stratified** splits so each set has a similar share.

## Try it

Train a decision tree on any dataset and print both training and test accuracy. Then add a column that secretly equals the answer and see the score jump.

## A mistake to avoid

Trying twenty models and picking the one with the best test score. That score is now optimistic, because you used it to choose.

## The warning sign

A result that looks ==too good to be true usually is==. Check for a feature that is only known after the outcome, such as "refund issued" when predicting fraud, and for duplicate rows appearing in both train and test.
