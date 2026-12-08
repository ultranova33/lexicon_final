---
{
 "title": "How a model learns manners",
 "topic": "Pretraining, fine tuning and RLHF",
 "slug": "pretraining-fine-tuning-and-rlhf",
 "track": "genai",
 "order": 9,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A raw language model asked a question may reply with more questions. Why?",
 "byte": "A pretrained model is good at continuing text, which is not the same as helping you.",
 "teaser": "Next stop: LoRA and quantisation.",
 "explain": "the stages that turn a base model into an assistant",
 "sources": [
  {
   "title": "Hugging Face LLM course",
   "url": "https://huggingface.co/learn/llm-course/chapter1/1"
  },
  {
   "title": "Ouyang et al: Training language models to follow instructions",
   "url": "https://arxiv.org/abs/2203.02155"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Base model",
   "def": "A model after pretraining and before further tuning."
  }
 ],
 "quiz": [
  {
   "q": "Pretraining typically teaches a model to",
   "options": [
    "Follow only one command",
    "Predict the next token",
    "Draw diagrams by hand"
   ],
   "answer": 1,
   "why": "Over a very large amount of text."
  },
  {
   "q": "RLHF uses",
   "options": [
    "Human preferences between answers",
    "Only spelling rules",
    "No data"
   ],
   "answer": 0,
   "why": "Those preferences guide further training."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Your chatbot needs today's college timetable. What is the better first approach?",
    "options": [
     "Give it the timetable at question time",
     "Hope it knows",
     "Pretrain a new model"
    ],
    "answer": 0,
    "why": "Changing facts are better supplied than trained in."
   }
  }
 ],
 "checked": false
}
---

A chat assistant is usually built in stages.

## Think of an education

First, wide reading. Then worked examples of how to answer well. Then feedback on which of two answers is better. Each stage shapes behaviour differently.

## Pretraining

The model predicts the next token across an enormous body of text. This is where most knowledge and language ability come from, and where most of the compute goes. The result is a **base model**.

## Supervised fine tuning

Train further on examples of instructions with good responses. The model learns the ==format and behaviour of being helpful==.

## Preference tuning

People compare answers and say which is better. In **RLHF**, a reward model learns those preferences and the language model is optimised against it with reinforcement learning. **DPO** learns from preference pairs more directly, without a separate reinforcement learning loop.

These steps improve helpfulness and safety but do not guarantee truth. A model can learn to ==sound confident or agreeable== because people liked that.

{{predict}}

## Should you fine tune?

Roughly: try a better **prompt** first. If the model lacks facts, use **retrieval**. Fine tune when you need a consistent style or format, or a narrow task done reliably, and have good examples.

## Try it

Compare a small base model and its instruction tuned version on Hugging Face with the same question. The difference in behaviour is obvious. Then write ten example pairs for a task you care about and notice how hard consistent examples are.

## What matters most

==The quality of examples beats the quantity.== Keep a test set the model never trains on, and check for lost abilities after tuning. Do not train on private or personal data without permission, since models can repeat what they have seen.
