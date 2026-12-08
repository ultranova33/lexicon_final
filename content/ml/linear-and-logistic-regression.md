---
{
 "title": "Lines and probabilities",
 "topic": "Linear and logistic regression",
 "slug": "linear-and-logistic-regression",
 "track": "ml",
 "order": 5,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Predict marks from study hours. Now predict pass or fail. Same method?",
 "byte": "Despite its name, logistic regression is used for classification.",
 "teaser": "Next stop: decision trees and random forests.",
 "explain": "what linear and logistic regression predict",
 "sources": [
  {
   "title": "scikit-learn: Linear models",
   "url": "https://scikit-learn.org/stable/modules/linear_model.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Coefficient",
   "def": "The weight a model gives to one input."
  }
 ],
 "quiz": [
  {
   "q": "Linear regression predicts",
   "options": [
    "A cluster name",
    "A continuous number",
    "Only yes or no"
   ],
   "answer": 1,
   "why": "Such as price or marks."
  },
  {
   "q": "Ordinary least squares minimises",
   "options": [
    "The number of features",
    "The number of rows",
    "The sum of squared errors"
   ],
   "answer": 2,
   "why": "Big misses count much more."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "What range of values can the sigmoid function output?",
    "options": [
     "Only whole numbers",
     "Any number",
     "Between 0 and 1"
    ],
    "answer": 2,
    "why": "That is why it can be read as a probability."
   }
  }
 ],
 "checked": false
}
---

These two are the first models to try. They are fast, readable and surprisingly strong baselines.

## Think of a ruler through dots

Plot hours studied against marks. Lay a ruler so it passes as close to the dots as possible. That is linear regression with one input.

## Linear regression

```
prediction = w0 + w1*x1 + w2*x2 + ...
```

Training picks weights that ==minimise the sum of squared differences== between prediction and truth. Each coefficient says how much the output changes when that input rises by one, with the others held fixed.

## Logistic regression

For yes or no, a straight line can give 1.7 or minus 3, which are not probabilities. So pass the same weighted sum through the **sigmoid**:

```
p = 1 / (1 + exp(-z))
```

Large positive z gives a value near 1, large negative near 0. A **threshold**, often 0.5, turns it into a decision. It is trained by minimising **log loss**, which punishes confident wrong answers heavily.

{{predict}}

## Choosing the threshold

0.5 is not sacred. For disease screening you might act at 0.2 to miss fewer cases.

## Limits

Both assume the relationship is simple in the inputs given. Curves need new features such as squares or interactions. Outliers can drag a squared error line badly. Strongly correlated inputs make individual coefficients unreliable.

## Try it

```
from sklearn.linear_model import LogisticRegression
X = [[1], [2], [3], [4], [5], [6]]
y = [0, 0, 0, 1, 1, 1]
m = LogisticRegression().fit(X, y)
print(m.predict_proba([[3.5]]))
```

Change the data and see the probability at 3.5 move.

## Checking the fit

For linear regression, plot the errors against the predictions. A random cloud is good. A curve or a funnel shape says the model is missing something.

## Why keep them

==You can explain them to a non programmer.== In lending or health, that matters. Build this first, record its score, and ask any fancier model to earn its extra complexity. And remember that a coefficient shows association in your data, not proof that one thing causes the other.
