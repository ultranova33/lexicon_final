---
{
 "title": "Who is behind this shop?",
 "topic": "Seller onboarding and KYC",
 "slug": "seller-onboarding-and-kyc",
 "track": "ecommerce",
 "order": 23,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A new seller wants to list phones and get paid tomorrow. Would you say yes?",
 "byte": "KYC checks identity before money flows, because fraud is cheaper to stop early.",
 "teaser": "Next stop: marketplace payouts.",
 "explain": "why platforms verify sellers and how to build that flow",
 "sources": [
  {
   "title": "Reserve Bank of India: master direction on KYC",
   "url": "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11566"
  }
 ],
 "glossary": [
  {
   "term": "KYC",
   "def": "Know Your Customer: confirming identity and assessing risk."
  },
  {
   "term": "AML",
   "def": "Anti money laundering measures."
  }
 ],
 "quiz": [
  {
   "q": "When is the main verification best done?",
   "options": [
    "Before money is paid out",
    "After a year",
    "Never"
   ],
   "answer": 0,
   "why": "Money that has left is hard to recover."
  },
  {
   "q": "How should identity documents be stored?",
   "options": [
    "In a public folder",
    "Encrypted, with limited access and a retention rule",
    "In the chat log"
   ],
   "answer": 1,
   "why": "They are highly sensitive personal data."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A seller's bank account name does not match the business documents. What should happen?",
    "options": [
     "Ignore it",
     "Pay twice as fast",
     "Hold payouts and review"
    ],
    "answer": 2,
    "why": "A mismatch is a common sign of error or fraud."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A marketplace takes money from buyers and passes it to sellers. If a seller is fake, the buyers lose and the platform answers for it.

{{predict}}

## What KYC means

**Know Your Customer (KYC)** is confirming who someone is and judging the risk of dealing with them. Banks and regulated payment firms must follow Reserve Bank directions, and they pass many of these checks on to the platforms that use them.

## A typical seller flow

1. Collect business or personal details.
2. Verify identity and tax numbers.
3. Verify the bank account, often by confirming the account holder's name.
4. Screen against sanctions or risk lists where required.
5. Approve, ask for more, or reject.

Model this as states, such as `submitted`, `in_review`, `verified`, `rejected`, and ==let only verified sellers receive money==.

## It is not one and done

Details change and behaviour can turn suspicious. Re-check periodically and when something odd happens, such as a sudden jump in sales or a changed bank account just before a payout. These monitoring duties are part of **anti money laundering (AML)** work.

## Handle the documents with care

- Collect only what you are required to.
- Encrypt files and limit who can open them.
- Log every access.
- Delete when the legal retention period ends.
- Never put identity numbers in logs or web addresses.

Using a licensed verification provider usually beats building your own document handling.

## An audit trail

Record who approved each seller, when and on what evidence. If a problem appears months later, you can show what was checked. Keep the decision history even when a document itself must be deleted, since the two have different retention needs.

## Be humane

Honest sellers get stuck on blurry photos and name spelling differences. Say exactly what failed and how to fix it, and give a person to appeal to. ==A good flow is strict about proof and kind about mistakes==.
