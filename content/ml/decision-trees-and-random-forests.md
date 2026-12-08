---
{
 "title": "Twenty questions, then a vote",
 "topic": "Decision trees and random forests",
 "slug": "decision-trees-and-random-forests",
 "track": "ml",
 "order": 6,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "One tree changes completely when you remove a few rows. How do you trust it?",
 "byte": "A random forest is many imperfect trees that disagree in useful ways.",
 "teaser": "Next stop: gradient boosting.",
 "explain": "how trees split and why forests are steadier",
 "sources": [
  {
   "title": "scikit-learn: Decision trees",
   "url": "https://scikit-learn.org/stable/modules/tree.html"
  },
  {
   "title": "scikit-learn: Ensembles",
   "url": "https://scikit-learn.org/stable/modules/ensemble.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Leaf",
   "def": "An end point of a tree that gives the prediction."
  }
 ],
 "quiz": [
  {
   "q": "A split is chosen to make the groups",
   "options": [
    "As pure as possible",
    "As large as possible",
    "Alphabetical"
   ],
   "answer": 0,
   "why": "Measured by Gini or entropy for classes."
  },
  {
   "q": "A random forest classifier combines trees by",
   "options": [
    "Picking the first tree",
    "Multiplying their depths",
    "Voting or averaging probabilities"
   ],
   "answer": 2,
   "why": "Averaging smooths individual errors."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You let a tree grow until every training example sits in its own leaf. Likely result?",
    "options": [
     "Overfitting",
     "Underfitting",
     "Great on new data"
    ],
    "answer": 0,
    "why": "It has memorised the training set."
   }
  }
 ],
 "checked": false
}
---

A decision tree is a flowchart learned from data.

## Think of a doctor's questions

Fever? Yes. Cough? No. Each answer narrows the possibilities until a conclusion. A tree learns which questions to ask, and in what order.

## Growing a tree

1. Look at every feature and possible cut.
2. Choose the one that best separates the classes, measured by **Gini impurity** or **entropy**.
3. Repeat inside each group.
4. Stop at a depth limit or when groups are small or pure.

For regression, splits reduce the spread of the values, and a leaf predicts their average.

## The weakness

{{predict}}

Trees are also unstable: small data changes can alter the first split and everything below. Limit depth, require a minimum number of samples per leaf, or prune.

## Random forests

Train many trees, each on a **bootstrap sample** (rows drawn with replacement), and at each split consider only a random subset of features. Then vote or average. ==The randomness makes trees differ, and averaging cancels many of their mistakes.== This is called **bagging** with feature randomness.

## Handy properties

Trees need no feature scaling and can capture interactions. Forests give **feature importance** scores, though these can mislead for features with many distinct values. Permutation importance is a useful check.

## Try it

```
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.datasets import load_iris
d = load_iris()
t = DecisionTreeClassifier(max_depth=2).fit(d.data, d.target)
print(export_text(t, feature_names=d.feature_names))
```

Read the rules aloud. Then compare its test score with `RandomForestClassifier`.

## A mistake to avoid

Reading importance as cause. A feature can rank high because it moves together with the real reason. Check with someone who knows the subject before acting on it.

## When to use which

==A single shallow tree for explanation, a forest for accuracy with little tuning.== Forests are a dependable choice for tables of mixed features. They are larger and slower to predict than one tree, and neither is good at predicting values beyond the range seen in training.
