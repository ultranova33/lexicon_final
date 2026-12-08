---
{
 "title": "Describing a million things",
 "topic": "Product catalogues",
 "slug": "product-catalogues",
 "track": "ecommerce",
 "order": 3,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "One T-shirt, four colours, five sizes. Is that one product or twenty?",
 "byte": "What you add to the cart is usually not the product. It is one variant of it.",
 "teaser": "Next stop: shopping cart state.",
 "explain": "how products, variants and SKUs are modelled",
 "sources": [
  {
   "title": "Wikipedia: Stock keeping unit",
   "url": "https://en.wikipedia.org/wiki/Stock_keeping_unit"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Variant",
   "def": "One specific version of a product, such as red in size M."
  }
 ],
 "quiz": [
  {
   "q": "Stock count belongs to",
   "options": [
    "The brand",
    "The SKU",
    "The category"
   ],
   "answer": 1,
   "why": "You sell and run out of a specific combination."
  },
  {
   "q": "An order should store the price",
   "options": [
    "Never",
    "As it was at the time of purchase",
    "Only by linking to today's price"
   ],
   "answer": 1,
   "why": "Later price changes must not rewrite history."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A shirt comes in 3 colours and 4 sizes, all sold. How many SKUs?",
    "options": [
     "12",
     "7",
     "1"
    ],
    "answer": 0,
    "why": "Each combination is tracked separately."
   }
  }
 ],
 "checked": false
}
---

A **catalogue** is the shop's record of what exists. Cart, search, stock and orders all read from it.

## Think of a shoe shop

On the shelf is one model. In the storeroom are boxes, each a particular colour and size, each with its own label. Customers choose the model, then buy a box.

## The usual shape

```
product(id, name, description, brand)
variant(id, product_id, sku, price_paise)
inventory(variant_id, warehouse_id, quantity)
```

The **product** holds shared details. Each **variant** has its own **SKU**, price and images. ==Stock is tracked per SKU, often per location.==

{{predict}}

## Different attributes

Laptops have memory and screen size. Shirts have fabric and fit. A column for every possible attribute gets silly. Common choices are a flexible JSON column for category specific fields, or separate attribute tables. Keep the fields you filter on well structured.

## Money

Store prices as integers in the smallest unit, such as paise. Floating point numbers cannot represent many decimals exactly.

## Reads far outnumber writes

Product pages are viewed constantly and edited rarely, so they cache well. Images go to object storage with a CDN in front, and search gets its own index built from the catalogue.

## Try it

Pick a phone on any shopping app, change the colour and storage, and watch what changes: price, images, delivery date. Then design tables that explain all of it.

## Categories

Categories usually form a tree, such as clothing, then men, then shirts. Let a product appear in the right place without copying it.

## Mistakes that hurt later

Using the product name as an identifier, which breaks when someone fixes a typo. Deleting a product that old orders refer to: ==mark it inactive instead==. And letting an order read the live price, so that last year's invoice changes when you run a sale today. Copy name, price and tax onto the order line when it is placed.
