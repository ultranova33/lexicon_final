---
{
 "title": "A fast partner that needs review",
 "topic": "AI coding assistants",
 "slug": "ai-coding-assistants",
 "track": "genai",
 "order": 24,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "The assistant wrote 200 lines in seconds. Are you going to merge them unread?",
 "byte": "You are still responsible for every line you ship.",
 "teaser": "Next stop: open models and their licences.",
 "explain": "how to use an AI coding assistant well and safely",
 "sources": [
  {
   "title": "Claude Code docs: VS Code",
   "url": "https://code.claude.com/docs/en/vs-code"
  }
 ],
 "glossary": [
  {
   "term": "Agent",
   "def": "A model that can read files, run commands and act in steps."
  },
  {
   "term": "Diff",
   "def": "The lines added and removed by a change."
  }
 ],
 "quiz": [
  {
   "q": "Which request is likely to give a better result?",
   "options": [
    "Make it better",
    "Add input validation to signup, keep the API unchanged, and add tests",
    "Fix stuff"
   ],
   "answer": 1,
   "why": "Clear goals and constraints guide the work."
  },
  {
   "q": "What should you avoid pasting into any assistant without permission?",
   "options": [
    "A sorting question",
    "A variable naming question",
    "Secrets and private customer data"
   ],
   "answer": 2,
   "why": "Sensitive data may be stored or processed elsewhere."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The assistant says all tests pass. What is the sensible move?",
    "options": [
     "Run them or read the output yourself",
     "Merge without looking",
     "Delete the tests"
    ],
    "answer": 0,
    "why": "Verify claims, especially before shipping."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Coding assistants complete lines, explain code and, as **agents**, read your project, edit files and run commands.

{{predict}}

## Ask like you would a colleague

Say what you want, why, what must not change and how you will know it is done. Point to the relevant files. "Fix the bug" is a guess; "login fails when the email has capitals, add a test that shows it, then fix it" is a task.

## Work in small steps

Ask for a plan on anything large. Make one change at a time and commit often, so a wrong turn is easy to undo.

## Review the diff

==Read every change as if a new teammate wrote it==. Watch for:

- code that handles only the happy path,
- invented functions or options,
- tests weakened until they pass,
- security slips such as unchecked input,
- changes you did not ask for.

## Check by running

Tests, type checks and actually using the feature are your evidence. A confident summary is not.

## Give it your project's rules

Many tools read a notes file in the repository: how to build, naming habits, what to avoid. It saves repeating yourself.

## Safety

Agents that run commands deserve limits. Review commands that delete, deploy or send data. Keep secrets out of prompts, and be wary of instructions hidden in web pages or files the agent reads. Follow your workplace's rules on what code may be shared.

## A good first use

Point it at an unfamiliar part of a project and ask how a request travels from the button to the database. Then open the files it names and check. You learn the codebase and also learn how much to trust the tool.

## Keep learning

If you accept code you cannot explain, you will not be able to fix it at 2 am. Ask the assistant to explain, then check the explanation against the documentation.

==Use it to go faster at what you understand, and to learn what you do not==.
