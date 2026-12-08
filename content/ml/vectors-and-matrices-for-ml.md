---
{
 "title": "Data as arrows and tables",
 "topic": "Vectors and matrices for ML",
 "slug": "vectors-and-matrices-for-ml",
 "track": "ml",
 "order": 17,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A song, a photo and a customer all become lists of numbers. Then what?",
 "byte": "A neural network layer is mostly one matrix multiplication and a squiggle.",
 "teaser": "Next stop: loss functions, how a model knows it is wrong.",
 "explain": "what dot products and matrix multiplication do in ML",
 "sources": [
  {
   "title": "3Blue1Brown: essence of linear algebra",
   "url": "https://www.3blue1brown.com/topics/linear-algebra"
  }
 ],
 "glossary": [
  {
   "term": "Vector",
   "def": "An ordered list of numbers."
  },
  {
   "term": "Dot product",
   "def": "Multiply matching entries and add them up."
  }
 ],
 "quiz": [
  {
   "q": "A matrix of shape 100 by 4 times a matrix of shape 4 by 3 gives",
   "options": [
    "100 by 3",
    "4 by 4",
    "It cannot be done"
   ],
   "answer": 0,
   "why": "Inner sizes must match and outer sizes remain."
  },
  {
   "q": "What is usually in one row of a data matrix?",
   "options": [
    "One label name only",
    "One example",
    "The model's code"
   ],
   "answer": 1,
   "why": "Columns are features, rows are examples."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two users rate films as vectors. Their dot product is large and positive. What does it suggest?",
    "options": [
     "They have never watched anything",
     "Their ratings are opposites",
     "Their tastes point in a similar direction"
    ],
    "answer": 2,
    "why": "Matching signs and large values add up."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

You can do plenty of machine learning without proofs, but you cannot avoid vectors and matrices. They are how data is held and processed.

{{predict}}

## Vectors

A **vector** is a list of numbers. A flat might be `[850, 2, 5]`: area, bedrooms, floor. You can think of it as a point, or as an arrow from the origin.

## The dot product

```
[1, 2, 3] . [4, 5, 6] = 4 + 10 + 18 = 32
```

A linear model's prediction is exactly this: features dotted with weights, plus a constant.

The dot product also measures alignment. Divide by both lengths and you get **cosine similarity**, which compares direction and ignores size. Search over text embeddings relies on it.

==Vectors that point the same way score high, which is how machines judge "similar"==.

## Matrices

A **matrix** is a grid. A dataset of 1000 flats with 3 features is 1000 by 3. Multiplying it by a vector of 3 weights makes all 1000 predictions at once.

## The shape rule

`(m by n)` times `(n by k)` gives `(m by k)`. The inner numbers must match. Many bugs in ML code are shape mistakes, so print shapes early and often.

```
import numpy as np
X = np.random.rand(1000, 3)
w = np.array([2.0, 5.0, 1.0])
print((X @ w).shape)   # (1000,)
```

## Why it is fast

Libraries and graphics processors run these operations in parallel. ==A single matrix operation is usually far faster than a Python loop== over the same numbers.

## Transformations

A matrix can also be seen as a transformation that rotates, stretches or squashes space. Neural networks stack such transformations with simple non-linear functions in between. Without those, a hundred layers would collapse into one.

## One practical habit

When a library reports a shape error, write the shapes beside each line on paper. The mismatch usually jumps out: a row where a column was expected, or a missing second dimension that needs a reshape.

## Watch the scale

If one feature is in lakhs and another is between 0 and 1, the large one dominates distances and dot products. Scale them first.
