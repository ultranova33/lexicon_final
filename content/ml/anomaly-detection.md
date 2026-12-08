---
{
 "title": "Spotting the one that does not belong",
 "topic": "Anomaly detection",
 "slug": "anomaly-detection",
 "track": "ml",
 "order": 25,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your server's traffic triples at 3 am. Attack, sale or broken monitor?",
 "byte": "Often you have plenty of normal data and almost no examples of trouble.",
 "teaser": "That is the end of the machine learning line. Try a revision round.",
 "explain": "how to find unusual cases without many examples of them",
 "sources": [
  {
   "title": "digna: machine learning anomaly detection",
   "url": "https://digna.ai/blog/machine-learning-anomaly-detection"
  },
  {
   "title": "scikit-learn: novelty and outlier detection",
   "url": "https://scikit-learn.org/stable/modules/outlier_detection.html"
  }
 ],
 "glossary": [
  {
   "term": "Anomaly",
   "def": "An observation that differs markedly from what is normal."
  },
  {
   "term": "False alarm",
   "def": "A flag raised for something harmless."
  }
 ],
 "quiz": [
  {
   "q": "Why is ordinary classification often hard here?",
   "options": [
    "There is too little normal data",
    "Computers cannot compare numbers",
    "There are very few labelled anomalies"
   ],
   "answer": 2,
   "why": "Rare events give the model little to learn from."
  },
  {
   "q": "Traffic of 10,000 requests is normal at noon and strange at 3 am. This is a",
   "options": [
    "Contextual anomaly",
    "Syntax error",
    "Missing label"
   ],
   "answer": 0,
   "why": "Whether it is unusual depends on the context."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A detector flags 500 events a day and almost all are harmless. What usually happens next?",
    "options": [
     "People love every alert",
     "People start ignoring it",
     "The attacks stop"
    ],
    "answer": 1,
    "why": "Too many false alarms destroy trust."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**Anomaly detection** finds cases that do not fit: a strange card payment, a failing sensor, a sudden spike in errors.

{{predict}}

## Start with simple rules

For one number, compare with its usual range. Flag values more than a few standard deviations from the mean, or beyond the interquartile range. The median and its spread resist being distorted by the very outliers you seek.

For time series, compare with the same hour on earlier days. ==Normal depends on context==.

## Learned methods

- **Isolation Forest** splits data at random; odd points get isolated in fewer splits.
- **Local Outlier Factor** flags points in much sparser neighbourhoods than their neighbours.
- **One-class SVM** learns a boundary around normal data.
- **Autoencoders** learn to compress and rebuild normal data; a poor rebuild suggests something unusual.

```
model = IsolationForest(contamination=0.01).fit(X_normal)
flags = model.predict(X_new)   # -1 means anomaly
```

## Unusual is not bad

A festival sale looks like an anomaly and is good news. The model points; a person or a rule decides what it means.

## The alert budget

Ask how many alerts someone can actually investigate each day, and set the threshold to match. ==A detector nobody trusts is worse than no detector==, because it creates a false sense of safety.

## Evaluating

Accuracy is meaningless when 99.9 per cent is normal. Use precision and recall on whatever labelled incidents you have, and review a sample of flags regularly.

## A card example

A card is used in Chennai and, five minutes later, in another country. Each payment looks ordinary on its own. Together they are impossible, which is why useful detectors often compare an event with that customer's recent history rather than judging it alone.

## Keep it fresh

Normal drifts as the product grows. Retrain on recent data, and be careful not to teach the model that an ongoing problem is the new normal. Feed investigation outcomes back as labels, and in time you may be able to train a proper classifier.
