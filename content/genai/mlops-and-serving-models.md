---
{
 "title": "Keeping a model alive in the real world",
 "topic": "MLOps and serving models",
 "slug": "mlops-and-serving-models",
 "track": "genai",
 "order": 15,
 "level": 3,
 "category": "Concept",
 "minutes": 3,
 "hook": "The notebook scored 95%. Six months later users say it is useless. What happened?",
 "byte": "A model can get worse without a single line of code changing, because the world changed.",
 "teaser": "Last stop on this track. Pick a new one from Explore.",
 "explain": "how models are packaged, served and watched",
 "sources": [
  {
   "title": "Google Cloud: MLOps continuous delivery",
   "url": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  },
  {
   "title": "vLLM documentation",
   "url": "https://docs.vllm.ai/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Inference",
   "def": "Running a trained model to get a prediction."
  }
 ],
 "quiz": [
  {
   "q": "Batching requests on a GPU mainly improves",
   "options": [
    "Throughput",
    "Screen colour",
    "The training labels"
   ],
   "answer": 0,
   "why": "Many inputs are processed together."
  },
  {
   "q": "To reproduce a model you should version",
   "options": [
    "Nothing",
    "Code, data and settings",
    "Only the final accuracy"
   ],
   "answer": 1,
   "why": "All three affect the result."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Students' search habits change after a new semester and accuracy slowly falls. This is",
    "options": [
     "A compiler error",
     "Drift",
     "Overclocking"
    ],
    "answer": 1,
    "why": "Live data no longer resembles training data."
   }
  }
 ],
 "checked": false
}
---

Training a model is one afternoon. Running it reliably is the job. **MLOps** is the set of practices for that.

## Think of a restaurant after opening night

The recipe worked once. Now you need the same dish every day, fresh ingredients, a way to notice complaints, and a plan when a supplier changes.

## The cycle

1. Track experiments: code, data version, settings, results.
2. Package the model with its preprocessing, often in a **Docker** image.
3. Register a version and test it.
4. Deploy gradually, for example to a small share of users first.
5. Monitor, and roll back or retrain when needed.

## Serving

**Online** serving answers one request at a time through an API. **Batch** scoring processes many rows on a schedule. Choose batch if nobody is waiting.

For large language models, servers such as **vLLM** group requests together and manage the KV cache to use the GPU well. Larger batches raise throughput but can add delay.

## Watching

Latency, errors and cost, as for any service. Also the inputs and predictions.

{{predict}}

**Data drift** means inputs have changed. **Concept drift** means the relationship between inputs and correct answers has changed. True labels often arrive late, so ==watch input distributions as an early signal==.

## Try it

Wrap a small scikit-learn model in a FastAPI endpoint, put it in a Docker container, and log every request and prediction. Send odd inputs and see what breaks.

## Start small

==Version everything and be able to roll back.== That alone beats most fancy tooling. Add automated retraining only after you trust your checks, because automatically shipping a worse model is easy. Keep a simple fallback, such as a rule or the previous version, for the day the new one misbehaves.
