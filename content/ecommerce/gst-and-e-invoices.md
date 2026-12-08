---
{
 "title": "The invoice the tax system can read",
 "topic": "GST and e-invoices",
 "slug": "gst-and-e-invoices",
 "track": "ecommerce",
 "order": 22,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A business sale is more than a PDF. The government wants the data too.",
 "byte": "An e-invoice is reported to a government portal, which returns a unique reference.",
 "teaser": "Next stop: seller onboarding and KYC.",
 "explain": "how GST appears on invoices and what e-invoicing adds",
 "sources": [
  {
   "title": "NIC: GST e-invoice project",
   "url": "https://www.nic.gov.in/project/gst-e-invoice/"
  }
 ],
 "glossary": [
  {
   "term": "IRN",
   "def": "Invoice Reference Number, a unique ID returned for a reported invoice."
  },
  {
   "term": "HSN code",
   "def": "A code that classifies goods for tax."
  }
 ],
 "quiz": [
  {
   "q": "What does the e-invoice system give back?",
   "options": [
    "A new bank account",
    "A delivery date",
    "A reference number and signed QR code"
   ],
   "answer": 2,
   "why": "These show the invoice was registered."
  },
  {
   "q": "Why store the tax rate on each invoice line?",
   "options": [
    "Rates can change, and old invoices must stay correct",
    "To make the file larger",
    "Rates never change"
   ],
   "answer": 0,
   "why": "An invoice records what applied on that day."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A seller and buyer are in the same Indian state. How is GST on the sale usually split?",
    "options": [
     "Only integrated GST",
     "Central GST and state GST",
     "No tax applies"
    ],
    "answer": 1,
    "why": "Within a state the tax is shared; between states integrated GST applies."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**GST**, the Goods and Services Tax, is India's main tax on supplies. If your software sells things, it has to calculate and record it correctly.

{{predict}}

## The split

- Sale within one state: **CGST** (central) plus **SGST** (state).
- Sale between states: **IGST** (integrated).

The place of supply rules decide which applies, and they have details for services and digital goods.

## What a tax invoice carries

Seller and buyer details, GST identification numbers where relevant, a unique invoice number, date, items with **HSN** or service codes, taxable value, rates and tax amounts.

## E-invoicing

For businesses above a turnover threshold, business to business invoices must be reported to an authorised portal. It validates the data and returns an **Invoice Reference Number (IRN)** and a signed QR code. ==An e-invoice is structured data registered with the system, not just a digital picture of paper==.

Thresholds and rules have changed several times. ==Confirm the current ones with official sources or an accountant==.

## Design tips

- Keep rates in a table with start and end dates, never as constants in code.
- Copy the rate, code and amounts onto each invoice line, so later changes do not rewrite history.
- Use exact decimals and one clear rounding rule.
- Never reuse or silently edit invoice numbers; corrections use credit or debit notes.
- Queue portal calls and retry safely, since external systems go down.

## When the portal is unreachable

Plan for it. Keep the invoice in a waiting state, retry with growing gaps and show staff which ones are stuck. Do not invent a reference number to keep things moving, and do not send the same invoice again without checking whether the first attempt was accepted.

## Know your limits

Tax is a legal matter. An engineer's job is to make the rules configurable, keep an audit trail and flag unclear cases to someone qualified. Guessing a rate to unblock a release is how businesses end up with penalties.
