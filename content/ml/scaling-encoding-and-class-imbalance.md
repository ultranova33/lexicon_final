---
{
 "title": "Preparing features fairly",
 "topic": "Scaling, encoding and class imbalance",
 "slug": "scaling-encoding-and-class-imbalance",
 "track": "ml",
 "order": 12,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The model thinks Chennai is \"greater than\" Delhi. Where did it get that idea?",
 "byte": "Oversampling before splitting can put copies of the same row in both train and test.",
 "teaser": "Next stop: precision, recall and F1.",
 "explain": "how to scale, encode and handle rare classes",
 "sources": [
  {
   "title": "scikit-learn: Preprocessing",
   "url": "https://scikit-learn.org/stable/modules/preprocessing.html"
  },
  {
   "title": "imbalanced-learn user guide",
   "url": "https://imbalanced-learn.org/stable/user_guide.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "One hot encoding",
   "def": "One yes or no column for each category."
  }
 ],
 "quiz": [
  {
   "q": "Standardisation gives a feature",
   "options": [
    "No values",
    "Values only 0 or 1",
    "Mean 0 and standard deviation 1"
   ],
   "answer": 2,
   "why": "It centres and rescales."
  },
  {
   "q": "SMOTE should be applied",
   "options": [
    "Only to the training data",
    "To the test data",
    "To both before splitting"
   ],
   "answer": 0,
   "why": "Evaluation must reflect real proportions."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You encode cities as 1, 2, 3 for a linear model. What goes wrong?",
    "options": [
     "The file gets smaller only",
     "Nothing",
     "The model reads an order and distance that do not exist"
    ],
    "answer": 2,
    "why": "Use one hot encoding for unordered categories."
   }
  }
 ],
 "checked": false
}
---

Models see numbers, and take them literally. Preparation decides what those numbers mean.

## Think of comparing athletes

One result is in seconds and another in metres. You convert them to a common scale before comparing anything.

## Scaling

- **Standardisation:** subtract the mean, divide by the standard deviation.
- **Min max scaling:** squeeze into 0 to 1.

It matters for distance and gradient based methods such as k-NN, SVM and neural networks. Tree models mostly do not care.

## Encoding categories

**One hot** for categories without order, like city. **Ordinal** numbers when order is real, like small, medium, large. For thousands of categories, consider grouping rare ones, hashing or learned embeddings.

{{predict}}

## Imbalanced classes

If 1 in 1000 is fraud, accuracy misleads. Options:

1. Use precision, recall, F1 or the precision recall curve.
2. Give the rare class more **weight** in the loss.
3. **Oversample** the rare class or **undersample** the common one.
4. **SMOTE:** create synthetic rare examples between existing ones.
5. Move the decision threshold.

==Resample only the training data.== The test set must look like the real world.

## In code

```
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
prep = ColumnTransformer([
    ("num", StandardScaler(), ["age"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"])])
```

`handle_unknown` stops a new city from crashing live predictions.

## Try it

Train logistic regression on imbalanced data with and without `class_weight="balanced"` and compare recall.

## A worked example

With 10 fraud cases among 10,000 payments, a model that always says "genuine" is 99.9 percent accurate and catches nothing. After adding class weights it may flag 60 payments and catch 8 of the frauds. Accuracy falls slightly, yet recall goes from 0 to 80 percent.

## Start simple

Try class weights and a better threshold before synthetic data. ==Fit every transformer on training data and save it with the model==, because a live input scaled differently from training produces nonsense with great confidence.
