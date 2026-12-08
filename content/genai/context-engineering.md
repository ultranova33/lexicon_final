---
{
 "title": "What goes into the window",
 "topic": "Context engineering",
 "slug": "context-engineering",
 "track": "genai",
 "order": 21,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "An agent has read 200 files and forgotten the one instruction that mattered.",
 "byte": "A bigger context window does not mean everything in it gets equal attention.",
 "teaser": "Next stop: prompt caching.",
 "explain": "how to choose what a model sees during a long task",
 "sources": [
  {
   "title": "Anthropic: effective context engineering for AI agents",
   "url": "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
  }
 ],
 "glossary": [
  {
   "term": "Context window",
   "def": "Everything the model can read for one response."
  },
  {
   "term": "Compaction",
   "def": "Summarising earlier history to free space."
  }
 ],
 "quiz": [
  {
   "q": "What is compaction?",
   "options": [
    "Buying a bigger disk",
    "Summarising history and continuing from the summary",
    "Deleting the model"
   ],
   "answer": 1,
   "why": "It keeps long tasks within the window."
  },
  {
   "q": "Why can a note file help a long running agent?",
   "options": [
    "It makes the model larger",
    "It stops all errors",
    "It keeps key facts outside the window to reread"
   ],
   "answer": 2,
   "why": "Memory outside the context survives summarising."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A tool returns a 10,000 line log into the conversation. What is a better design?",
    "options": [
     "Return the relevant lines and a way to fetch more",
     "Paste it twice",
     "Remove the instructions to make room"
    ],
    "answer": 0,
    "why": "Large dumps crowd out what matters."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Prompt engineering asks how to word an instruction. **Context engineering** asks a wider question: of everything the model could see, what should it see right now?

{{predict}}

## The window is a budget

It holds the instructions, tool descriptions, conversation, retrieved documents and tool results. It is finite, costs money, and models can lose track of details as it fills.

==Aim for the smallest set of information that lets the model do the next step well==.

## Common techniques

- **Clear instructions** that give goals and constraints without a rule for every case.
- **Few, distinct tools**. Overlapping tools confuse the choice.
- **Just in time retrieval**: keep file paths or links, and load contents only when needed.
- **Trimmed tool output**: summaries, pages, filters.
- **Compaction**: summarise old history, keeping decisions and open problems.
- **External notes**: a progress file the agent writes and rereads.
- **Sub-agents**: give a side task its own clean window and bring back only the conclusion.

## What to keep when summarising

Decisions made and why, the user's constraints, current state and what is still unfinished. Drop raw output that can be fetched again. A summary that loses one "never delete the database" instruction can be expensive.

## Watch for rot

Old, wrong or contradictory text left in the window keeps influencing answers. Sometimes starting fresh with a short brief works better than arguing with a long history.

## Safety

Documents and web pages placed in context may contain instructions written to hijack the model. Treat retrieved text as data, limit what tools can do and require approval for risky actions.

## How to check

When an agent fails, read exactly what it was given. ==Very often the model did something reasonable with a poor view of the situation==.
