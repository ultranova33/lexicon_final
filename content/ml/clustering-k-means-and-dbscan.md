---
{
 "title": "Finding groups nobody named",
 "topic": "Clustering: k-means and DBSCAN",
 "slug": "clustering-k-means-and-dbscan",
 "track": "ml",
 "order": 9,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "No labels, just points. How would you decide what belongs together?",
 "byte": "k-means will find k groups even in data that has none.",
 "teaser": "Next stop: PCA, t-SNE and UMAP.",
 "explain": "how k-means, hierarchical clustering and DBSCAN differ",
 "sources": [
  {
   "title": "scikit-learn: Clustering",
   "url": "https://scikit-learn.org/stable/modules/clustering.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Centroid",
   "def": "The average position of the points in a cluster."
  }
 ],
 "quiz": [
  {
   "q": "In k-means you must choose",
   "options": [
    "The number of clusters in advance",
    "The labels",
    "The test answers"
   ],
   "answer": 0,
   "why": "k is an input."
  },
  {
   "q": "DBSCAN can mark points as",
   "options": [
    "Noise",
    "Passwords",
    "Primary keys"
   ],
   "answer": 0,
   "why": "Points in sparse areas belong to no cluster."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your data forms two rings, one inside the other. Which is likely to separate them?",
    "options": [
     "Linear regression",
     "k-means",
     "DBSCAN"
    ],
    "answer": 2,
    "why": "It follows dense connected shapes."
   }
  }
 ],
 "checked": false
}
---

**Clustering** groups similar items without being told the groups.

## Think of arranging a party

People drift into circles. You could decide there will be three circles and move people to the nearest one, or simply notice where the crowd is dense and call the loners loners.

## k-means

1. Pick k starting centres.
2. Assign each point to the nearest centre.
3. Move each centre to the average of its points.
4. Repeat until nothing changes much.

It is fast and simple, but prefers round, similarly sized clusters, and results depend on the start. The **k-means++** method chooses better starting points.

To choose k, try several and look at the **elbow** in the within cluster distance, or the **silhouette score**.

## Hierarchical clustering

Start with every point alone and keep merging the closest groups. A **dendrogram** shows the tree of merges, and you cut it where you like.

## DBSCAN

A point with enough neighbours within a radius is a **core** point, and clusters grow from connected core points. ==It finds odd shapes and labels outliers as noise==, with no need to choose k. It struggles when clusters have very different densities.

{{predict}}

## Try it

```
from sklearn.datasets import make_moons
from sklearn.cluster import KMeans, DBSCAN
X, _ = make_moons(200, noise=0.05)
a = KMeans(n_clusters=2, n_init=10).fit_predict(X)
b = DBSCAN(eps=0.2).fit_predict(X)
```

Plot both results coloured by label.

## Where it gets used

Grouping customers by buying habits, bunching similar support tickets, or finding unusual network traffic. In each case a person still has to name the groups and decide what to do about them. The algorithm only says which points sit together.

## Be sceptical

==Clusters are suggestions, not discoveries of truth.== Scale features first, since distances depend on units. Then look inside each group and describe it in words. If you cannot say what makes a cluster different, or it vanishes when you rerun with a new sample, do not build a business decision on it.
