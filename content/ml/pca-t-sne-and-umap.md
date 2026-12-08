---
{
 "title": "Squashing many columns into two",
 "topic": "PCA, t-SNE and UMAP",
 "slug": "pca-t-sne-and-umap",
 "track": "ml",
 "order": 10,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your data has 300 columns. How could you possibly look at it?",
 "byte": "In a t-SNE picture, the distance between two far apart blobs may mean very little.",
 "teaser": "Next stop: cleaning data and outliers.",
 "explain": "what dimensionality reduction keeps and loses",
 "sources": [
  {
   "title": "scikit-learn: PCA",
   "url": "https://scikit-learn.org/stable/modules/decomposition.html"
  },
  {
   "title": "scikit-learn: Manifold learning",
   "url": "https://scikit-learn.org/stable/modules/manifold.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Component",
   "def": "A new axis built from a mix of the original features."
  }
 ],
 "quiz": [
  {
   "q": "PCA components are",
   "options": [
    "Cluster labels",
    "Randomly chosen columns",
    "Directions of greatest variance, at right angles to each other"
   ],
   "answer": 2,
   "why": "Each captures as much remaining spread as possible."
  },
  {
   "q": "t-SNE is mainly used for",
   "options": [
    "Storing money",
    "Sorting files",
    "Visualising"
   ],
   "answer": 2,
   "why": "It shows local neighbourhoods."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The first two components explain 95% of the variance. What does that suggest?",
    "options": [
     "Two dimensions keep most of the spread",
     "The model is 95% accurate",
     "95% of rows were deleted"
    ],
    "answer": 0,
    "why": "Little variation is lost, though not necessarily nothing useful."
   }
  }
 ],
 "checked": false
}
---

Many features are hard to see, slow to process and often repetitive. **Dimensionality reduction** finds a smaller description.

## Think of a shadow

A 3D object casts a 2D shadow. Hold it well and you can tell what it is. Hold it badly and a cup looks like a block. The method is choosing the angle.

## PCA

**Principal Component Analysis** finds new axes: the first points where the data varies most, the second where it varies most among directions at right angles, and so on. Keep the first few.

It is linear, fast and repeatable. ==Scale features first==, or the largest units dominate. The **explained variance ratio** tells you how much each axis keeps.

{{predict}}

## t-SNE and UMAP

Both are non linear methods that try to keep near neighbours near. They produce striking 2D maps of clusters.

Read them carefully: ==cluster sizes and gaps between clusters can be misleading==, and settings such as perplexity or neighbour count change the picture. UMAP is often faster on large data. Use them to explore, not as proof.

## Try it

```
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
X, y = load_digits(return_X_y=True)
p = PCA(n_components=2).fit(X)
print(p.explained_variance_ratio_)
xy = p.transform(X)
```

Plot `xy` coloured by digit. Then try `TSNE` from `sklearn.manifold` and compare. Run it with two perplexity values.

## A mistake to avoid

Fitting PCA on all the data before splitting lets the test rows influence the axes. Fit it on the training data and apply the same transformation to the rest. A pipeline handles this for you.

## When it helps

Speeding up a model, removing noise, compressing data and spotting odd groups. The cost is meaning: "component 1" is a blend of many columns and harder to explain than "age". And high variance is not the same as usefulness: the direction that separates your classes might be one with small spread. Check the model's performance with and without the reduction.
