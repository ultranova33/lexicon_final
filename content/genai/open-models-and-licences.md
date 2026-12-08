---
{
 "title": "Free to download is not free to use",
 "topic": "Open models and licences",
 "slug": "open-models-and-licences",
 "track": "genai",
 "order": 25,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You found a model online. Can your startup legally ship it?",
 "byte": "Open weights and open source are not always the same thing.",
 "teaser": "That is the end of the GenAI line. Try a revision round.",
 "explain": "how to read a model's licence before using it",
 "sources": [
  {
   "title": "Hugging Face docs: repository licences",
   "url": "https://huggingface.co/docs/hub/en/repositories-licenses"
  }
 ],
 "glossary": [
  {
   "term": "Open weights",
   "def": "The trained parameters are downloadable."
  },
  {
   "term": "Licence",
   "def": "The legal terms that say what you may do."
  }
 ],
 "quiz": [
  {
   "q": "Which is generally considered a permissive licence?",
   "options": [
    "A non commercial only licence",
    "No licence at all",
    "Apache 2.0"
   ],
   "answer": 2,
   "why": "It allows broad use, with some conditions."
  },
  {
   "q": "A repository has no licence. What should you assume?",
   "options": [
    "You do not have permission to reuse it freely",
    "Anything is allowed",
    "It is public domain"
   ],
   "answer": 0,
   "why": "Without a grant, rights remain with the author."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A model's files are public but its licence forbids commercial use. Can you sell a product built on it?",
    "options": [
     "Yes, downloading grants all rights",
     "Not under that licence",
     "Only on weekends"
    ],
    "answer": 1,
    "why": "Availability is not permission."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Many capable models can be downloaded and run on your own machines. What you may do with them depends on the **licence**.

{{predict}}

## Three words that get mixed up

- **Closed**: you use it only through the provider's service.
- **Open weights**: you can download the trained numbers, under stated terms.
- **Open source**: a stronger claim, about the freedom to use, study, change and share, which for models also raises questions about training data and code.

==Being able to download a model does not tell you what you are allowed to do with it==.

## Kinds of licence

- **Permissive**, such as MIT or Apache 2.0: broad use, mainly keep the notices.
- **Custom model licences**: may limit certain uses, require naming the model or add conditions above a certain number of users.
- **Non commercial**: research and personal use only.
- **None stated**: do not assume permission.

## Check before building

1. Read the licence on the model card, not a forum summary.
2. Look at the base model too. A fine tuned model usually inherits obligations.
3. Check the licences of training datasets you add.
4. Note rules about using outputs to train other models.
5. Record the model name, version and licence in your project.

## Open or hosted?

Running your own model gives control over data and versions, but you pay for hardware and operations. A hosted service is easier to start with and changes on the provider's schedule. Compare quality on your own task, total cost and where the data must stay.

## Safety of downloads

Model files from strangers can be risky. Prefer trusted publishers and safer file formats, and avoid running unfamiliar code that a repository asks you to execute.

For anything commercial, ==ask someone qualified when the terms are unclear==. It is far cheaper than removing a model from a launched product.
