---
{
 "title": "Helping people find the thing",
 "topic": "Product search and filters",
 "slug": "product-search-and-filters",
 "track": "ecommerce",
 "order": 6,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You typed \"blak shoos\" and still found black shoes. How?",
 "byte": "Search engines look words up in an index built in advance, not by reading every product.",
 "teaser": "Next stop: order management systems.",
 "explain": "how an inverted index and facets power product search",
 "sources": [
  {
   "title": "Elastic docs: Elasticsearch",
   "url": "https://www.elastic.co/docs/get-started"
  },
  {
   "title": "PostgreSQL docs: Full text search",
   "url": "https://www.postgresql.org/docs/current/textsearch-intro.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Inverted index",
   "def": "A map from each word to the items containing it."
  }
 ],
 "quiz": [
  {
   "q": "A facet is",
   "options": [
    "A payment method",
    "A filter with counts, such as brand or size",
    "A type of server"
   ],
   "answer": 1,
   "why": "It helps narrow results."
  },
  {
   "q": "The search index is usually",
   "options": [
    "Typed by hand each time",
    "The only record of orders",
    "A copy built from the main database"
   ],
   "answer": 2,
   "why": "The catalogue stays the source of truth."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your shop uses LIKE '%shoe%' on a very large table. What is the likely problem?",
    "options": [
     "It is too accurate",
     "It is slow and does no ranking",
     "It deletes rows"
    ],
    "answer": 1,
    "why": "A leading wildcard cannot use an ordinary B-tree index."
   }
  }
 ],
 "checked": false
}
---

If people cannot find it, you cannot sell it. Product search is more than matching text.

## Think of a book's index

The back of a textbook lists words with page numbers. Look up "paging" and jump there. An **inverted index** does this for every word in every product.

## Preparing the text

Text is split into words, lowercased and reduced to a base form, so "shoes" matches "shoe". Synonym lists connect "mobile" and "phone". **Fuzzy matching** allows a small number of wrong letters.

## Ranking

Matches are ordered by signals: how well the words match, which field matched (a title counts more than a description), popularity, ratings, stock and price. ==Relevance is a product decision as much as an algorithm.==

{{predict}}

## Filters and facets

**Filters** cut the list: size 9, under 2000. **Facets** also show counts per option, so users do not pick a combination with nothing in it.

## Keeping it fresh

Product changes flow from the database to the search engine, often through a queue. A short delay is normal. ==Check price and stock again from the source before selling.==

## Tools

Elasticsearch, OpenSearch, Solr, Meilisearch and Typesense are common. For a modest catalogue, PostgreSQL's full text search plus the `pg_trgm` extension for typos can be enough.

## Try it

Search a big shop with a spelling mistake, a synonym and a very specific phrase. Note what it handles. Then load a few hundred products into PostgreSQL and try `to_tsvector` and `to_tsquery`.

## Improve with evidence

Log searches that return ==no results== or get no clicks. They tell you exactly which synonyms and products are missing. Start there before reaching for machine learning ranking. Also design the empty state: suggest a simpler term or popular categories, never a blank page.
