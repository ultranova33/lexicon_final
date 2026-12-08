---
{
 "title": "Remembering what you picked",
 "topic": "Shopping cart state",
 "slug": "shopping-cart-state",
 "track": "ecommerce",
 "order": 4,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You added items on your phone, then opened the laptop. Where did the cart go?",
 "byte": "The price shown in your cart is a suggestion until the server confirms it at checkout.",
 "teaser": "Next stop: inventory syncing and overselling.",
 "explain": "where cart data lives and how guest carts merge",
 "sources": [
  {
   "title": "MDN: Web Storage API",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Guest cart",
   "def": "A cart belonging to someone who has not logged in."
  }
 ],
 "quiz": [
  {
   "q": "To see a cart on two devices, it must be stored",
   "options": [
    "On the server, tied to the user",
    "In the page title",
    "Only in one browser"
   ],
   "answer": 0,
   "why": "Browser storage stays on that device."
  },
  {
   "q": "When a guest logs in, a good cart behaviour is to",
   "options": [
    "Charge immediately",
    "Merge guest items into the saved cart",
    "Throw both away"
   ],
   "answer": 1,
   "why": "Nobody expects their picks to vanish."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A user edits the price stored in their browser to 1 rupee. What should the server charge?",
    "options": [
     "The price from its own database",
     "1 rupee",
     "Nothing"
    ],
    "answer": 0,
    "why": "Never trust amounts sent by the client."
   }
  }
 ],
 "checked": false
}
---

A cart seems trivial until a user has two devices, no account and a sale ending in ten minutes.

## Think of a shopping basket

In a store you carry it with you. Online, you must decide who holds the basket: the browser, or the shop.

## Where to keep it

- **In the browser** (`localStorage` or a cookie): simple, works without login, but stays on one device and can be lost.
- **On the server**, in a database or Redis: follows the user, survives reinstalls, costs more to run.

A common mix: guests get a cart ID in a cookie pointing to a server cart, and ==it is merged when they log in==.

## What to store

Variant ID and quantity. Not the price you will charge. ==Prices, offers and availability are rechecked by the server== when the cart is shown and again at checkout.

{{predict}}

## Merging

Same item in both carts: add the quantities or keep the larger one, within stock limits. Pick a rule and apply it consistently. Tell the user if something changed.

## Cart and stock

Adding to cart usually does **not** reserve stock, or abandoned carts would block everyone. Reservation happens later, at checkout, for a limited time. Tickets and flash sales are the usual exceptions, with short timers.

## Try it

Open a shop in a private window, add an item, then check developer tools under Application for cookies and storage. Log in and see what happens to your item.

## Edge cases worth a minute

An item goes out of stock while in the cart. Two tabs change the quantity. A coupon expires. For updates, send ==the intended quantity== ("set to 2") rather than "add 1", so a repeated request does not keep piling items on. These details are what make a cart feel solid, and they are fair game in a design interview.
