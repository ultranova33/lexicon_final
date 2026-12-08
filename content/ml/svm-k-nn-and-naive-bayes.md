---
{
 "title": "Three classic classifiers",
 "topic": "SVM, k-NN and Naive Bayes",
 "slug": "svm-k-nn-and-naive-bayes",
 "track": "ml",
 "order": 8,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Spam filter, nearest neighbour and a wide margin. Which one when?",
 "byte": "k-NN does almost no training. It does its work when you ask it a question.",
 "teaser": "Next stop: clustering.",
 "explain": "the idea behind SVM, k-NN and Naive Bayes",
 "sources": [
  {
   "title": "scikit-learn: Support vector machines",
   "url": "https://scikit-learn.org/stable/modules/svm.html"
  },
  {
   "title": "scikit-learn: Nearest neighbours",
   "url": "https://scikit-learn.org/stable/modules/neighbors.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Margin",
   "def": "The gap between the decision boundary and the closest points."
  }
 ],
 "quiz": [
  {
   "q": "SVM looks for the boundary with",
   "options": [
    "The most points on it",
    "The widest margin",
    "No data"
   ],
   "answer": 1,
   "why": "The closest points are called support vectors."
  },
  {
   "q": "Naive Bayes assumes features are",
   "options": [
    "Sorted",
    "Always equal",
    "Independent given the class"
   ],
   "answer": 2,
   "why": "That is the naive part."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "In k-NN, one feature is salary in rupees and another is age. Without scaling, what dominates distance?",
    "options": [
     "Salary",
     "Neither",
     "Age"
    ],
    "answer": 0,
    "why": "Its numbers are far larger."
   }
  }
 ],
 "checked": false
}
---

Three simple ideas that still appear in interviews and real pipelines.

## k nearest neighbours

To classify a new point, find the **k** closest known examples and let them vote. Like asking your nearest neighbours which water supplier they use.

Small k follows noise, large k blurs boundaries. ==Scale features first==, because distance is everything. Prediction gets slow as data grows.

{{predict}}

## Support vector machine

Draw the boundary between two classes that leaves the ==widest possible margin==. Only the points near the boundary, the **support vectors**, decide it. A setting called C controls how much misclassification is tolerated.

When no straight line works, the **kernel trick** compares points as if they lived in a higher dimensional space. The RBF kernel is a common choice.

## Naive Bayes

Use Bayes' rule: how likely is each class given these words? It assumes the features are independent once you know the class. That is rarely true, yet it works well for text such as spam detection, and trains extremely fast. **Smoothing** stops one unseen word from forcing a probability to zero.

## Try it

```
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
texts = ["win free prize", "meeting at five",
         "free offer now", "lunch at college"]
y = [1, 0, 1, 0]
v = CountVectorizer()
m = MultinomialNB().fit(v.fit_transform(texts), y)
print(m.predict(v.transform(["free prize now"])))
```

## An example you can picture

For movie recommendations, k-NN finds the students whose ratings look most like yours and suggests what they enjoyed. For spam, Naive Bayes notes that words such as "prize" appear far more in junk mail. For two well separated types of leaf measurements, an SVM draws the widest road between them.

## Picking one

Naive Bayes for a quick text baseline. k-NN when similar cases really do behave alike and data is modest. SVM for medium sized data with clear separation, accepting that training grows expensive with many rows. ==Compare them all against logistic regression==, which is often just as good and easier to explain.
