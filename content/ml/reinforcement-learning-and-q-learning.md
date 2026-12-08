---
{
 "title": "Learning by trying",
 "topic": "Reinforcement learning and Q-learning",
 "slug": "reinforcement-learning-and-q-learning",
 "track": "ml",
 "order": 15,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "No one tells the robot the right move. How does it get good?",
 "byte": "An agent that never explores may never discover that something better exists.",
 "teaser": "Last stop on this track. Try deep learning and GenAI next.",
 "explain": "how an agent learns from rewards using Q values",
 "sources": [
  {
   "title": "Gymnasium documentation",
   "url": "https://gymnasium.farama.org/"
  },
  {
   "title": "Sutton and Barto: Reinforcement Learning book",
   "url": "http://incompleteideas.net/book/the-book-2nd.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Policy",
   "def": "The agent's rule for choosing actions."
  }
 ],
 "quiz": [
  {
   "q": "A Q value estimates",
   "options": [
    "Future reward from taking an action in a state",
    "The size of the dataset",
    "The screen width"
   ],
   "answer": 0,
   "why": "It includes what comes later."
  },
  {
   "q": "A discount factor near 0 makes the agent",
   "options": [
    "Care mostly about immediate reward",
    "Plan very far ahead",
    "Ignore rewards"
   ],
   "answer": 0,
   "why": "Later rewards are shrunk heavily."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An agent always picks the action that currently looks best. What is the risk?",
    "options": [
     "It tries too many",
     "It stops running",
     "It never tries possibly better ones"
    ],
    "answer": 2,
    "why": "This is the cost of no exploration."
   }
  }
 ],
 "checked": false
}
---

In **reinforcement learning**, an agent acts in an environment, sees the new situation and receives a reward. It aims for the most reward over time.

## Think of training a puppy

No manual, only treats and the lack of them. It slowly works out which behaviour in which situation pays off. A puppy has instincts, while an agent often starts from nothing.

## The words

**State:** where you are. **Action:** what you do. **Reward:** the score you get. **Policy:** how you choose.

## Q-learning

Keep a table `Q[state, action]`: how good it is to take that action there. After each step, nudge it:

```
target = reward + gamma * max(Q[next_state])
Q[s, a] += alpha * (target - Q[s, a])
```

`alpha` is the learning rate. `gamma`, the **discount factor**, sets how much the future counts. ==Good outcomes slowly spread backwards== to the earlier moves that led to them.

## Explore or exploit

{{predict}}

A common rule is **epsilon greedy**: with a small probability act randomly, otherwise take the best known action.

## When tables are too big

With images or huge state spaces, a neural network estimates Q instead. This is a **deep Q network**.

## Try it

Install Gymnasium and solve `FrozenLake-v1` with a Q table. Start with `is_slippery=False`, then turn slipping on and see how much harder it becomes.

## Delayed credit

The hard part is working out which earlier action deserves praise for a reward that arrives much later, as when one early chess move decides the game. The update rule passes value back a step at a time.

## Where care is needed

==Agents optimise exactly the reward you wrote, not the one you meant.== Reward a game agent for points and it may loop collecting them without finishing. Training often needs huge numbers of attempts, so it is usually done in simulation. For many business problems with logged data and clear labels, supervised learning is the simpler and safer tool.
