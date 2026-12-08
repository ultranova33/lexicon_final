---
{
 "title": "Searching by meaning",
 "topic": "Vector databases",
 "slug": "vector-databases",
 "track": "genai",
 "order": 19,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A user types \"money not returned\". Your help page says \"refund delay\". Match?",
 "byte": "Texts with similar meaning get vectors that sit close together.",
 "teaser": "Next stop: chunking and reranking.",
 "explain": "what a vector database does and how it searches quickly",
 "sources": [
  {
   "title": "Sharvin Shah: a guide to RAG",
   "url": "https://www.sharvinshah.com/guides/rag"
  },
  {
   "title": "AI system design guide: RAG fundamentals",
   "url": "https://github.com/ombharatiya/ai-system-design-guide/blob/main/06-retrieval-systems/01-rag-fundamentals.md"
  }
 ],
 "glossary": [
  {
   "term": "Embedding",
   "def": "A vector that represents the meaning of text or an image."
  },
  {
   "term": "ANN",
   "def": "Approximate nearest neighbour search."
  }
 ],
 "quiz": [
  {
   "q": "Why is approximate search used?",
   "options": [
    "Exact search is impossible",
    "Vectors cannot be stored",
    "Comparing with every vector is too slow at scale"
   ],
   "answer": 2,
   "why": "A little accuracy is traded for much speed."
  },
  {
   "q": "Which query is plain keyword search often better at?",
   "options": [
    "An exact error code",
    "A vague feeling",
    "A paraphrase"
   ],
   "answer": 0,
   "why": "Exact strings matter and embeddings may blur them."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You embed documents with one model and the query with a different one. What happens?",
    "options": [
     "Results improve",
     "The comparison becomes meaningless",
     "Nothing changes"
    ],
    "answer": 1,
    "why": "Each model places meanings in its own space."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Keyword search looks for matching words. **Semantic search** looks for matching meaning.

{{predict}}

## Embeddings

An embedding model turns text into a list of numbers. Similar meanings land near each other. "Money not returned" sits close to "refund delay" although they share no words.

A **vector database** stores these vectors with the original text and some details, and answers: which stored items are closest to this one?

## The flow

1. Embed every document once and store it.
2. Embed the question with the **same model**.
3. Find the nearest vectors.
4. Return their text.

## Finding neighbours quickly

Comparing against millions of vectors one by one is slow. **Approximate nearest neighbour (ANN)** indexes, such as **HNSW**, hop through a graph of neighbours and find very good matches far faster. ==You give up a little recall for a lot of speed==, and index settings control how much.

## Filters matter

Real queries have conditions: only this user's files, only this year. Check that your database applies such filters correctly, especially permissions. A search that returns another customer's document is a serious leak.

## Hybrid search

Embeddings can miss exact things such as product codes, names or error numbers. Combining keyword and vector results usually beats either alone.

## You may not need a new database

For modest sizes, the `pgvector` extension adds vector search to PostgreSQL, next to your other data. A dedicated system earns its place at larger scale or with special needs.

## Plan for change

If you switch embedding models, you must re-embed everything. Store which model produced each vector, and keep the original text so you can rebuild.

==Nearest does not mean relevant==. There is always a closest item, even when nothing in your collection answers the question, so check scores and results.
