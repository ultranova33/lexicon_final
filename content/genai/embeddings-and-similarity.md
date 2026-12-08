---
{
 "title": "Meaning as coordinates",
 "topic": "Embeddings and similarity",
 "slug": "embeddings-and-similarity",
 "track": "genai",
 "order": 6,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "\"Cheap flights\" and \"low cost air tickets\" share no words. How does search match them?",
 "byte": "In an embedding space, things with related meanings tend to sit near each other.",
 "teaser": "Next stop: self attention.",
 "explain": "how embeddings and cosine similarity find related text",
 "sources": [
  {
   "title": "Sentence Transformers documentation",
   "url": "https://sbert.net/"
  },
  {
   "title": "Google ML Crash Course: Embeddings",
   "url": "https://developers.google.com/machine-learning/crash-course/embeddings"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Vector",
   "def": "An ordered list of numbers."
  }
 ],
 "quiz": [
  {
   "q": "An embedding is",
   "options": [
    "A vector representing an item's meaning or features",
    "A compressed image of text",
    "A password"
   ],
   "answer": 0,
   "why": "A model learns the numbers."
  },
  {
   "q": "A vector database is built to",
   "options": [
    "Find nearest vectors quickly",
    "Print invoices",
    "Replace all SQL"
   ],
   "answer": 0,
   "why": "Usually with approximate search."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two vectors point in exactly the same direction but differ in length. Cosine similarity?",
    "options": [
     "-1",
     "0",
     "1"
    ],
    "answer": 2,
    "why": "Cosine looks at the angle, not the length."
   }
  }
 ],
 "checked": false
}
---

Computers compare numbers well and meanings badly. An **embedding** turns text, images or products into numbers so that comparing them becomes geometry.

## Think of a library map

Books on similar subjects are shelved close together. To find related reading, look nearby. Embedding space is a map with hundreds of directions instead of two.

## How it works

A trained model reads a sentence and outputs a **vector**, often several hundred numbers or more. No single number means "sport" or "food". ==Meaning lies in the position relative to others.==

## Measuring closeness

**Cosine similarity** compares directions:

```
cos(a, b) = dot(a, b) / (|a| * |b|)
```

1 means the same direction, 0 unrelated directions, -1 opposite.

{{predict}}

## Searching at scale

Comparing a query with millions of vectors one by one is slow. **Approximate nearest neighbour** indexes, such as HNSW, trade a little accuracy for speed. FAISS, pgvector and several vector databases offer this.

## Try it

```
from sentence_transformers import SentenceTransformer, util
m = SentenceTransformer("all-MiniLM-L6-v2")
v = m.encode(["cheap flights", "low cost air tickets",
              "how to make dosa"])
print(util.cos_sim(v, v))
```

The first two should score much higher with each other than with the third.

## Where you have met this

Shopping sites showing "similar items", music apps suggesting the next song, and search that understands a question in your own words all rely on comparing vectors. The same trick finds near duplicate support tickets, even when two students describe one problem very differently. Recommendation systems often embed users and items into one shared space.

## Practical cautions

==Vectors from different models cannot be compared==, so changing model means embedding everything again. Similar is not the same as correct: "the payment succeeded" and "the payment failed" can sit close together. For exact things such as order numbers, ordinary keyword search is better, and many good systems combine both. Embeddings can also carry biases from their training text, so test with the people and phrases your product will really meet.
