---
{
 "title": "Learning from the leftover mistakes",
 "topic": "Gradient boosting and XGBoost",
 "slug": "gradient-boosting-and-xgboost",
 "track": "ml",
 "order": 7,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "What if each new model only tried to fix what the previous ones got wrong?",
 "byte": "Boosted trees remain a very strong choice for data that fits in a table.",
 "teaser": "Next stop: SVM, k-NN and Naive Bayes.",
 "explain": "how boosting differs from bagging",
 "sources": [
  {
   "title": "XGBoost docs: Introduction to boosted trees",
   "url": "https://xgboost.readthedocs.io/en/stable/tutorials/model.html"
  },
  {
   "title": "scikit-learn: Ensembles",
   "url": "https://scikit-learn.org/stable/modules/ensemble.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Residual",
   "def": "The difference between the true value and the prediction."
  }
 ],
 "quiz": [
  {
   "q": "In boosting, trees are built",
   "options": [
    "Only once",
    "One after another",
    "All independently at once"
   ],
   "answer": 1,
   "why": "Each depends on the earlier ones."
  },
  {
   "q": "A smaller learning rate usually needs",
   "options": [
    "No validation",
    "Fewer rows",
    "More trees"
   ],
   "answer": 2,
   "why": "Each step contributes less."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The true value is 100 and the current model says 80. What does the next tree try to predict, for squared error?",
    "options": [
     "80",
     "20",
     "100"
    ],
    "answer": 1,
    "why": "It learns the remaining error."
   }
  }
 ],
 "checked": false
}
---

A random forest builds trees side by side. **Boosting** builds them in a line, each correcting the ones before.

## Think of proofreading

The first reader catches the obvious errors. The second focuses on what slipped through. Each pass is small, and together they are thorough.

## How it works

1. Start with a simple guess, such as the average.
2. Compute the errors.
3. Fit a **small tree** to those errors. More precisely, to the direction that reduces the loss, called the gradient.
4. Add a fraction of that tree to the model. The fraction is the **learning rate**.
5. Repeat many times.

{{predict}}

## The libraries

**XGBoost** adds regularisation and many engineering improvements, including handling missing values. **LightGBM** and **CatBoost** are popular alternatives, the first known for speed on large data, the second for handling categories.

## The settings that matter

Number of trees, learning rate, tree depth, and the share of rows and columns sampled per tree. ==More trees can overfit==, so use **early stopping**: stop when the validation score stops improving.

```
from sklearn.ensemble import HistGradientBoostingClassifier
m = HistGradientBoostingClassifier(
    learning_rate=0.1, early_stopping=True)
m.fit(X_train, y_train)
```

## Try it

Train this and a random forest on the same dataset. Then set the learning rate to 1.0 and to 0.01 and compare scores and number of iterations.

## A mistake to avoid

Using the test set for early stopping. It then helps choose the model, so its score is no longer a fair estimate. Stop using a validation set, and keep the test set for the end.

## Bagging against boosting

==Bagging mainly reduces variance; boosting mainly reduces bias==, while its regularisation keeps variance in check. Boosting often wins on accuracy but needs more care in tuning, and is more sensitive to noisy labels, since it keeps trying to fit them. For images, audio and raw text, neural networks are usually the better tool. For a spreadsheet of customer attributes, try boosted trees early.
