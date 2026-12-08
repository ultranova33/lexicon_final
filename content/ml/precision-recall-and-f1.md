---
{
 "title": "When 99% accuracy means nothing",
 "topic": "Precision, recall and F1",
 "slug": "precision-recall-and-f1",
 "track": "ml",
 "order": 13,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "A model is 99% accurate and completely useless. How?",
 "byte": "A model that always says \"not fraud\" can score 99% while catching zero frauds.",
 "teaser": "Next stop: gradient descent, or how models actually improve.",
 "explain": "the difference between precision and recall",
 "sources": [
  {
   "title": "Google ML Crash Course: Accuracy, recall, precision",
   "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
  }
 ],
 "glossary": [
  {
   "term": "False positive",
   "def": "The model raised an alarm that was wrong."
  },
  {
   "term": "False negative",
   "def": "The model missed a real case."
  }
 ],
 "quiz": [
  {
   "q": "A disease screening must not miss sick patients. Which metric matters most?",
   "options": [
    "Recall",
    "Accuracy",
    "Precision"
   ],
   "answer": 0,
   "why": "Missing a real case is the costly error."
  },
  {
   "q": "A model flags 10 emails as spam and 8 really are. What is the precision?",
   "options": [
    "80%",
    "20%",
    "100%"
   ],
   "answer": 0,
   "why": "Of what it flagged, 8 out of 10 were right."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "1 in 100 payments is fraud. A model says \"genuine\" every time. What is its accuracy?",
    "options": [
     "99%",
     "1%",
     "50%"
    ],
    "answer": 0,
    "why": "High accuracy, zero frauds caught."
   }
  }
 ],
 "checked": false
}
---

Your fraud model reports 99% accuracy. Your manager is thrilled. Then you notice only 1% of payments are fraud, and your model never flags anything.

## A security guard's two mistakes

A guard can stop a real student at the gate, or let an outsider walk in. Both are errors, but they do not cost the same. A single accuracy number hides which one is happening.

## Four boxes

Every prediction lands in one box of the **confusion matrix**: true positive, false positive, false negative or true negative.

{{predict}}

## The metrics

- **Accuracy:** all correct predictions divided by all predictions. Fine for balanced data, misleading otherwise.
- **Precision:** TP / (TP + FP). When the model raises an alarm, how often is it right?
- **Recall:** TP / (TP + FN). Of all the real cases, how many did it catch?
- **F1:** the harmonic mean of the two. ==It stays low unless both are decent.==

## Which one to care about

If missing a case is expensive, such as in disease screening, push **recall**. If false alarms are expensive, such as blocking a genuine UPI payment, watch **precision**.

They often pull against each other. Lower the score needed to raise an alarm and you catch more fraud, but you also annoy more honest people. All these numbers are measured at one chosen **threshold**, and change when you move it.

## Try it with real tools

In Python with scikit-learn:

```
from sklearn.metrics import classification_report, confusion_matrix
y_true = [0, 0, 0, 0, 1, 1]
y_pred = [0, 0, 0, 1, 1, 0]
print(confusion_matrix(y_true, y_pred))
print(classification_report(y_true, y_pred))
```

Before running it, work out the precision and recall for class 1 by hand. Then change one prediction and see what moves.

## At scale

On a million payments, even a small rate of false alarms means many blocked customers. Teams pick the threshold by weighing the cost of both mistakes, then keep checking as behaviour changes.

Keep it straight like this: ==precision is about your alarms, recall is about your misses==, and the threshold moves the balance.
