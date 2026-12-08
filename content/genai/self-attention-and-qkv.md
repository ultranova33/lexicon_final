---
{
 "title": "Words looking at each other",
 "topic": "Self attention and QKV",
 "slug": "self-attention-and-qkv",
 "track": "genai",
 "order": 7,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "\"The trophy did not fit in the bag because it was too big.\" What does \"it\" mean?",
 "byte": "Attention lets every token weigh every other token it is allowed to see.",
 "teaser": "Next stop: context windows, KV cache and MoE.",
 "explain": "how queries, keys and values produce attention",
 "sources": [
  {
   "title": "Vaswani et al: Attention Is All You Need",
   "url": "https://arxiv.org/abs/1706.03762"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Attention weight",
   "def": "How much one token draws on another."
  }
 ],
 "quiz": [
  {
   "q": "In QKV attention, the query is compared with",
   "options": [
    "Filters",
    "Keys",
    "Passwords"
   ],
   "answer": 1,
   "why": "The match decides how much of each value to take."
  },
  {
   "q": "Multi head attention",
   "options": [
    "Runs several attentions in parallel",
    "Uses several computers always",
    "Reads only headings"
   ],
   "answer": 0,
   "why": "Different heads can capture different relationships."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "In a text generating model, may a token attend to words that come after it?",
    "options": [
     "No, they are masked",
     "Yes, always",
     "Only to punctuation"
    ],
    "answer": 0,
    "why": "Otherwise it could see the answer it must predict."
   }
  }
 ],
 "checked": false
}
---

To understand a word you look at the others around it. **Self attention** is how a transformer does that.

## Think of a study group

You have a question (**query**). Each friend wears a label saying what they know (**key**) and has notes (**value**). You listen most to those whose labels match your question, and blend their notes.

## The steps

1. Each token's vector is turned into three: query, key and value.
2. Compare a token's query with every key using a dot product.
3. Scale, then apply softmax to get weights that add to 1.
4. Take the weighted sum of values.

```
Attention(Q, K, V) = softmax(Q K^T / sqrt(d)) V
```

`d` is the size of the key vectors. Dividing by its square root keeps the scores from growing so large that softmax saturates.

==The result is a new vector for each token that mixes in what it needs from others.==

{{predict}}

## Multiple heads and order

**Multi head attention** runs this several times with different learned projections, then combines them. Attention itself ignores order, so **positional information** is added.

A transformer block is attention, then a small feed forward network, with residual connections and normalisation, repeated many times.

## Try it

Compute it by hand for three tokens with tiny 2D vectors in NumPy. Print the weight matrix: each row should add to 1. Tools such as BertViz let you see attention weights in a real model.

## The cost

Every token compared with every token means work grows with the ==square of the length==. Doubling the text roughly quadruples this part, which is why long contexts are expensive and why much research targets cheaper attention. A caution when looking at pictures of weights: a bright line is not a full explanation of why a model answered as it did.
