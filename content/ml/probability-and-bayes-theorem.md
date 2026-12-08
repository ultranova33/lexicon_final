---
{
 "title": "A positive test, and why not to panic",
 "topic": "Probability and Bayes theorem",
 "slug": "probability-and-bayes-theorem",
 "track": "ml",
 "order": 16,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A test is 99 per cent accurate and says yes. Is it 99 per cent likely you have it?",
 "byte": "When something is rare, most positive alarms can be false ones.",
 "teaser": "Next stop: vectors and matrices, the shapes data takes.",
 "explain": "how Bayes theorem updates a belief with evidence",
 "sources": [
  {
   "title": "Guide to AI: probability",
   "url": "https://www.guidetoai.org/units/10"
  },
  {
   "title": "Analytics Vidhya: probability basics for machine learning",
   "url": "https://www.analyticsvidhya.com/blog/2021/04/probability-theory-basics-in-machine-learning/"
  }
 ],
 "glossary": [
  {
   "term": "Prior",
   "def": "How likely something was before the new evidence."
  },
  {
   "term": "Conditional probability",
   "def": "The chance of one thing given that another is known."
  }
 ],
 "quiz": [
  {
   "q": "What is the prior in that example?",
   "options": [
    "The test result",
    "The number of doctors",
    "The 1 in 1000 base rate"
   ],
   "answer": 2,
   "why": "It is what you believed before testing."
  },
  {
   "q": "P(A given B) and P(B given A) are",
   "options": [
    "Generally different",
    "Always equal",
    "Never related"
   ],
   "answer": 0,
   "why": "Mixing them up is a very common mistake."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A disease affects 1 in 1000. A test catches all cases and wrongly flags 1 in 100 healthy people. You test positive. Roughly how likely are you ill?",
    "options": [
     "99 per cent",
     "About 9 per cent",
     "50 per cent"
    ],
    "answer": 1,
    "why": "Out of 1000 people, about 1 is truly ill and about 10 healthy people are flagged."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Machine learning rarely says "certainly". It says "probably", and probability has rules.

{{predict}}

## Given that

**Conditional probability** is the chance of something once you know something else. The chance an email is spam is one number. The chance it is spam **given that** it contains "free prize" is another, much higher one.

## Bayes theorem

```
P(A | B) = P(B | A) * P(A) / P(B)
```

In words: start with what you believed (**prior**), weigh how well the evidence fits, and arrive at an updated belief (**posterior**).

## Count people, not percentages

Take 1000 people. The disease affects 1 of them. The test catches that person. It also wrongly flags 1 per cent of the 999 healthy ones, about 10 people. So 11 test positive, and only 1 is ill: roughly 9 per cent.

==A rare condition stays fairly unlikely after one positive result==. Forgetting this is called the **base rate fallacy**.

## Where models use it

- **Naive Bayes** classifiers estimate how likely each class is from the words or features present, assuming they are independent. The assumption is wrong and the method still works surprisingly well for text.
- Fraud and anomaly systems face rare events, so even a good model raises many false alarms.
- Classifier scores are often read as probabilities, which is only sensible if the model is **calibrated**: of the cases scored 0.8, about eight in ten should be true.

## Independence

Two events are independent if knowing one tells you nothing about the other. Multiplying probabilities is only valid then. Ten correlated clues are not ten pieces of fresh evidence.

## The habit

Whenever you read "99 per cent accurate", ask two questions: how common is the thing being detected, and accurate at what? ==Evidence updates a belief, it does not replace the starting point==.
