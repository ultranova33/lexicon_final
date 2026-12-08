---
{
 "title": "Where do you draw the line?",
 "topic": "ROC, AUC and thresholds",
 "slug": "roc-auc-and-thresholds",
 "track": "ml",
 "order": 21,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A model says 0.4 chance of fraud. Block the card or let it through?",
 "byte": "Move the threshold and you trade missed cases for false alarms.",
 "teaser": "Next stop: bagging and stacking, combining models.",
 "explain": "how ROC curves and thresholds describe a classifier",
 "sources": [
  {
   "title": "Google: ROC and AUC",
   "url": "https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc"
  },
  {
   "title": "Openlayer: ROC curve and AUC guide",
   "url": "https://www.openlayer.com/blog/roc-curve-auc-guide"
  }
 ],
 "glossary": [
  {
   "term": "Threshold",
   "def": "The score above which you call a case positive."
  },
  {
   "term": "AUC",
   "def": "The area under the ROC curve."
  }
 ],
 "quiz": [
  {
   "q": "What does an AUC of 0.5 mean?",
   "options": [
    "Perfect",
    "No better than random ranking",
    "Half the data is missing"
   ],
   "answer": 1,
   "why": "A diagonal ROC curve."
  },
  {
   "q": "The ROC curve plots true positive rate against",
   "options": [
    "Training time",
    "Number of features",
    "False positive rate"
   ],
   "answer": 2,
   "why": "Each point is one threshold."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You lower the fraud threshold from 0.5 to 0.2. What happens?",
    "options": [
     "More fraud is caught and more good payments are flagged",
     "Fewer cases are flagged",
     "Nothing changes"
    ],
    "answer": 0,
    "why": "A lower bar lets more cases count as positive."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Most classifiers output a score between 0 and 1. Turning it into yes or no needs a **threshold**, and 0.5 is only a default.

{{predict}}

## Two kinds of success and error

- **True positive rate**: of the real positives, how many did you catch?
- **False positive rate**: of the real negatives, how many did you wrongly flag?

Lower the threshold and both rise. Raise it and both fall.

## The ROC curve

Plot true positive rate against false positive rate for every threshold. A great model hugs the top left corner. A useless one follows the diagonal.

**AUC**, the area under that curve, sums it up. It can be read as the chance that a random positive is scored higher than a random negative. ==AUC judges how well the model ranks cases, not which threshold to use==.

## When positives are rare

With one fraud in a thousand, even a small false positive rate means many false alarms, and the ROC curve can look flattering. Look at the **precision-recall curve** too: of everything you flagged, how much was real?

## Choosing the threshold

Put costs on the errors. If missing a fraud costs 10,000 and checking a false alarm costs 100, you should flag even at fairly low scores. Compute expected cost across thresholds on validation data and pick the best.

==The right threshold comes from the consequences, not from the model==.

## More than two actions

You need not choose only block or allow. Approve low scores, ask for an extra check in the middle and send the highest to a person.

## Keep watching

If the mix of cases changes, the same threshold produces different rates. Monitor how many get flagged each week and revisit the choice.
