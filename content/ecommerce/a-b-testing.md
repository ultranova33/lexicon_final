---
{
 "title": "Let the users settle the argument",
 "topic": "A/B testing",
 "slug": "a-b-testing",
 "track": "ecommerce",
 "order": 25,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "The team argues: green button or blue? Opinions are free. What would evidence look like?",
 "byte": "Show two versions to random groups at the same time, then compare.",
 "teaser": "That is the end of the e-commerce line. Try a revision round.",
 "explain": "how to run an A/B test that you can trust",
 "sources": [
  {
   "title": "Evan Miller: how not to run an A/B test",
   "url": "https://www.evanmiller.org/how-not-to-run-an-ab-test.html"
  }
 ],
 "glossary": [
  {
   "term": "Variant",
   "def": "One of the versions being compared."
  },
  {
   "term": "Statistical significance",
   "def": "A measure of how surprising a result would be if there were no real difference."
  }
 ],
 "quiz": [
  {
   "q": "Why assign users randomly?",
   "options": [
    "To confuse them",
    "To save storage",
    "So the groups differ only in the version seen"
   ],
   "answer": 2,
   "why": "Otherwise something else could explain the difference."
  },
  {
   "q": "Should the same person see A one day and B the next?",
   "options": [
    "No, keep each user in one group",
    "Yes, always",
    "It makes no difference"
   ],
   "answer": 0,
   "why": "Mixing versions muddies the measurement."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You check results every hour and stop the moment version B leads. What is the risk?",
    "options": [
     "The test runs too long",
     "Declaring a winner that is only luck",
     "Users cannot see the page"
    ],
    "answer": 1,
    "why": "Repeated peeking raises the chance of a false win."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

An **A/B test** shows version A to some users and version B to others, chosen at random, during the same period. Then you compare what they did.

{{predict}}

## Decide before you start

- **One main measure**, such as completed purchases.
- **Guard measures** that must not get worse, such as refunds or page speed.
- **How big a change matters** to you.
- **How many users** you need to detect it.

==Write down the question and the stopping point first==, so you cannot move the goalposts later.

## Assign consistently

Hash the user ID together with the experiment name and use the result to pick a group. The same person always sees the same version, and different experiments are not tied to each other.

## Wait

Small samples swing wildly. Run for the planned size, and cover at least a full week, since weekday and weekend shoppers behave differently. Stopping as soon as one side looks ahead, often called **peeking**, produces many false winners unless your method is designed for it.

## Read with care

**Statistical significance** says a difference is unlikely to be pure chance. It does not say the difference is large or worth the effort. Look at the size of the effect and its range.

Testing twenty things and celebrating the one that "won" is another trap, because chance alone will hand you one now and then.

## Check the plumbing

If you meant to split evenly but one group is far smaller, something is broken. Fix that before believing any result.

## Be decent

Do not test things that mislead people or disadvantage a group unfairly. ==A test measures what moves a number, not whether it is the right thing to do==. That judgement stays with you.
