---
{
 "title": "Cut well, then sort again",
 "topic": "Chunking and reranking",
 "slug": "chunking-and-reranking",
 "track": "genai",
 "order": 20,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The answer is in your documents, yet the chatbot misses it. Where did it go?",
 "byte": "A chunk that is too small loses context. Too big and the point gets buried.",
 "teaser": "Next stop: context engineering.",
 "explain": "how chunking and reranking affect what a RAG system finds",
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
   "term": "Chunk",
   "def": "A piece of a document that is stored and retrieved."
  },
  {
   "term": "Reranker",
   "def": "A second model that re-orders retrieved results by relevance."
  }
 ],
 "quiz": [
  {
   "q": "Why retrieve 30 results and rerank to 5?",
   "options": [
    "The first pass is fast but rough, the second is careful",
    "To use more storage",
    "Thirty is required by law"
   ],
   "answer": 0,
   "why": "A reranker reads the question and passage together."
  },
  {
   "q": "What does overlap between chunks help with?",
   "options": [
    "Faster typing",
    "Ideas that straddle a boundary",
    "Removing duplicates"
   ],
   "answer": 1,
   "why": "A little repetition keeps context together."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A rule says \"refunds take 7 days\" and the next line says \"except for gift cards\". The split falls between them. What is the risk?",
    "options": [
     "The text gets longer",
     "Nothing at all",
     "The answer omits the exception"
    ],
    "answer": 2,
    "why": "Related sentences were separated."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

In **retrieval augmented generation (RAG)**, relevant passages are fetched and given to the model. If the right passage is not fetched, no clever prompt will save the answer.

{{predict}}

## Chunking

Documents are split into pieces before embedding.

- **Fixed size**: every few hundred tokens. Simple, but may cut mid thought.
- **By structure**: headings, paragraphs, functions. Usually better.
- **Overlap**: repeat a few sentences between neighbours.

Keep useful details with each chunk: document title, section, date and who may see it. A line like "this applies to premium plans" is lost if the heading is dropped.

==A chunk should make sense when read alone==.

## Two stage retrieval

The first search is quick and broad, say the top 30 by vector and keyword match. A **reranker** then reads the question together with each passage and scores how well it answers. Keep the best few.

The reranker is slower per item, which is why it only sees a shortlist.

## Debug in the right order

When an answer is wrong, look at what was retrieved before blaming the model.

1. Was the right passage in the shortlist? If not, fix chunking or search.
2. Was it cut during reranking? Tune that.
3. Was it supplied and ignored? Then improve the prompt.

## Tables and code

These suffer badly from naive splitting. Keep a table's header with its rows, and split code by functions rather than line counts.

## Measure it

Write fifty real questions and note which passage answers each. Then check how often it appears in your top results. ==Change one thing and rerun the same set==, instead of judging by a handful of lucky examples.

Also tell the model to say when the passages do not contain the answer. An honest "not found" beats a confident invention.
