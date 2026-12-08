---
{
 "title": "Models that take actions",
 "topic": "AI agents and MCP",
 "slug": "ai-agents-and-mcp",
 "track": "genai",
 "order": 13,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "A chatbot tells you how to book a ticket. What would it take to book it?",
 "byte": "A model does not run tools. It asks, and your program decides whether to run them.",
 "teaser": "Next stop: hallucinations and prompt injection.",
 "explain": "how tool calling loops work and what MCP standardises",
 "sources": [
  {
   "title": "Model Context Protocol documentation",
   "url": "https://modelcontextprotocol.io/docs/getting-started/intro"
  },
  {
   "title": "Anthropic: Building effective agents",
   "url": "https://www.anthropic.com/engineering/building-effective-agents"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Tool",
   "def": "A function the model may ask your program to call."
  }
 ],
 "quiz": [
  {
   "q": "MCP is",
   "options": [
    "A sorting method",
    "A type of GPU",
    "A standard way to connect AI applications to tools and data"
   ],
   "answer": 2,
   "why": "It reduces one off integrations."
  },
  {
   "q": "A sensible safety step for risky actions is",
   "options": [
    "Giving full admin rights",
    "Hiding the logs",
    "Asking a person to confirm"
   ],
   "answer": 2,
   "why": "Humans check what cannot be undone."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "The model replies \"call delete_user with id 5\". Who actually performs the deletion?",
    "options": [
     "The model by itself",
     "The user's keyboard",
     "Your code, if it chooses to"
    ],
    "answer": 2,
    "why": "The application executes tool calls and can refuse."
   }
  }
 ],
 "checked": false
}
---

An **agent** is a model that works in a loop: decide, act with a tool, look at the result, and decide again.

## Think of an assistant with a phone

You ask for a table for four. They call, hear it is full, try another place and report back. Each step depends on the last result.

## Tool calling

1. You describe the tools: name, purpose and inputs.
2. The model replies with a request to call one.
3. Your code ==validates and runs it==.
4. The result goes back to the model.
5. Repeat until it answers or a limit is reached.

{{predict}}

**Memory** is usually stored text or data that gets added back into later prompts. **Planning** is breaking a goal into steps.

## MCP

Every app wiring every service by hand is wasteful. The **Model Context Protocol** is an open standard: an **MCP server** exposes tools, resources and prompts, and any compatible application can use them. Think of it as a common plug, though a plug says nothing about whether the device is safe.

## Try it

Write one tool, `get_marks(roll_no)`, with fake data, and use any model API's tool calling to answer a question with it. Print each step of the loop. Then ask for something no tool covers and see what happens.

## Keep it on a short lead

==Use an agent only when the steps cannot be written in advance.== A fixed workflow is cheaper, faster and easier to test. Give tools the least permission needed, cap the number of steps and the cost, log every call, and require confirmation before payments, deletions or messages. Text returned by a tool or a web page is untrusted input, and may try to give your agent new orders.
