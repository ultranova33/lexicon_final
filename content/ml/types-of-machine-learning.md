---
{
 "title": "Four ways a machine learns",
 "topic": "Types of machine learning",
 "slug": "types-of-machine-learning",
 "track": "ml",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Nobody labelled the data. Can a model still learn something?",
 "byte": "Large language models are first trained by hiding the next word from them and asking for it.",
 "teaser": "Next stop: train, validation and test splits.",
 "explain": "how supervised, unsupervised, self supervised and reinforcement learning differ",
 "sources": [
  {
   "title": "Google: Machine Learning Crash Course",
   "url": "https://developers.google.com/machine-learning/crash-course"
  },
  {
   "title": "scikit-learn user guide",
   "url": "https://scikit-learn.org/stable/user_guide.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Label",
   "def": "The correct answer attached to an example."
  }
 ],
 "quiz": [
  {
   "q": "Predicting house price from past sales with known prices is",
   "options": [
    "Supervised",
    "Unsupervised",
    "Reinforcement"
   ],
   "answer": 0,
   "why": "Each example has the right answer."
  },
  {
   "q": "Reinforcement learning learns from",
   "options": [
    "A fixed answer key only",
    "Rewards received after actions",
    "Nothing"
   ],
   "answer": 1,
   "why": "Trial, feedback and adjustment."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You have thousands of customers and no labels, and want to find natural groups. Which type?",
    "options": [
     "Reinforcement",
     "Unsupervised",
     "Supervised"
    ],
    "answer": 1,
    "why": "Clustering needs no labels."
   }
  }
 ],
 "checked": false
}
---

Machine learning means finding patterns from data instead of writing every rule yourself. The types differ in what feedback the model gets.

## Think of learning to cook

With a teacher showing correct dishes, sorting a pantry on your own, covering part of a recipe and guessing it, or tasting your own attempts and adjusting. Machines have versions of all four.

## The types

- **Supervised:** examples come with labels. Predict a number (**regression**) or a category (**classification**). Spam or not spam.
- **Unsupervised:** no labels. Find structure, such as groups of similar users or unusual transactions.
- **Self supervised:** the labels come from the data itself. Hide a word and predict it. ==This is how large language models are pretrained.==
- **Reinforcement:** an agent acts, receives **rewards** and learns a strategy. Game playing and robot control.

There is also **semi supervised** learning, with a few labels and lots of unlabelled data.

{{predict}}

## Choosing

Start from the question and the data. Do you have the right answers for past cases? Supervised. Only raw records? Unsupervised. Can you try actions and measure the result safely? Perhaps reinforcement.

## Try it

In Python with scikit-learn, load the iris dataset. First train a classifier using the species labels. Then hide the labels, run k-means with three clusters and compare the groups with the real species.

```
from sklearn.datasets import load_iris
from sklearn.cluster import KMeans
X, y = load_iris(return_X_y=True)
print(KMeans(n_clusters=3, n_init=10).fit_predict(X))
```

## Mixing them

Real systems often combine types. A chat model is pretrained in a self supervised way, then tuned with labelled examples and human preferences.

## A sober word

==Labels are often the expensive part==, and wrong labels teach wrong lessons. Before any model, try a simple rule as a baseline. If "flag orders above this amount" does nearly as well, the clever model may not be worth maintaining. In interviews, naming the type is easy. Explaining where the labels would come from shows you have actually thought about it.
