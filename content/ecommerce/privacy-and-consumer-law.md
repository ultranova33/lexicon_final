---
{
 "title": "What you may do with user data",
 "topic": "Privacy and consumer law",
 "slug": "privacy-and-consumer-law",
 "track": "ecommerce",
 "order": 15,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your app saves birthdays \"just in case\". Is that allowed?",
 "byte": "Data you never collected can never leak.",
 "teaser": "Last stop on this track. Try system design next.",
 "explain": "the basic duties apps have towards users' data",
 "sources": [
  {
   "title": "MeitY: Data protection framework",
   "url": "https://www.meity.gov.in/data-protection-framework"
  },
  {
   "title": "GDPR text",
   "url": "https://gdpr-info.eu/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Consent",
   "def": "A clear, informed agreement that can be withdrawn."
  }
 ],
 "quiz": [
  {
   "q": "Data minimisation means",
   "options": [
    "Deleting the app",
    "Using small fonts",
    "Collecting only what you need"
   ],
   "answer": 2,
   "why": "Less data, less risk."
  },
  {
   "q": "India's data protection law passed in 2023 is the",
   "options": [
    "DPDP Act",
    "PCI DSS",
    "HTTP Act"
   ],
   "answer": 0,
   "why": "Digital Personal Data Protection Act."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A signup form has a pre ticked box agreeing to marketing. Is that good consent?",
    "options": [
     "Yes",
     "Only for students",
     "No, consent should be an active choice"
    ],
    "answer": 2,
    "why": "A default tick is not a clear action."
   }
  }
 ],
 "checked": false
}
---

If your app has users, you handle personal data, and laws apply even to small projects that go public. This is an overview, not legal advice.

## Think of lending a notebook

A friend lends you notes to study. You may not photocopy them for others or keep them forever. Purpose and permission matter.

## The two names to know

**GDPR** is the European Union's regulation. It can apply to organisations outside the EU that offer goods or services to people there. India's **DPDP Act** was passed in 2023, with rules notified in 2025 and duties phasing in over time. Check the current position before relying on dates.

## Shared ideas

- Say what you collect and why, in plain words.
- Have a lawful basis, often **consent**.
- Use data ==only for that purpose==.
- Collect and keep as little as you can.
- Let people see, correct and delete their data.
- Protect it, and report breaches as required.

{{predict}}

Children's data carries extra duties, such as verifiable parental consent under the DPDP Act.

## Consumer protection

In India, online sellers also follow consumer protection rules for e-commerce: show seller details, total price and return and refund terms, and offer a way to raise complaints.

## Try it

Open the privacy settings of an app you use. Find what it holds about you and how to delete your account. Then list every personal field your own project stores and write one reason for each. ==Delete the ones with no reason.==

## Build it in

Hash passwords with a slow, salted algorithm such as bcrypt or Argon2. Encrypt traffic. Restrict who can read the database. Keep personal data out of logs and URLs. Plan account deletion ==before launch==, not after the first request. Privacy added late means hunting through backups, logs and third party tools you have already forgotten about.
