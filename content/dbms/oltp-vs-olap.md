---
{
 "title": "Running the shop versus studying it",
 "topic": "OLTP vs OLAP",
 "slug": "oltp-vs-olap",
 "track": "dbms",
 "order": 25,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A report over three years of sales slows checkout for everyone. Why share one database?",
 "byte": "OLTP handles many tiny transactions. OLAP scans huge amounts to summarise them.",
 "teaser": "That is the end of the databases line. Try a revision round.",
 "explain": "why transactions and analytics often use different databases",
 "sources": [
  {
   "title": "ClickHouse: OLTP vs OLAP",
   "url": "https://clickhouse.com/resources/engineering/oltp-vs-olap"
  },
  {
   "title": "OLake: OLTP vs OLAP",
   "url": "https://olake.io/learn/oltp-vs-olap/"
  }
 ],
 "glossary": [
  {
   "term": "Column store",
   "def": "Storage that keeps each column's values together."
  },
  {
   "term": "ETL",
   "def": "Extract, transform and load data into another system."
  }
 ],
 "quiz": [
  {
   "q": "Which is a typical OLTP task?",
   "options": [
    "Five year sales trends",
    "Training a report on all history",
    "Placing one order"
   ],
   "answer": 2,
   "why": "It touches a few rows and must be quick and correct."
  },
  {
   "q": "What is a data warehouse for?",
   "options": [
    "Analysis across large combined data",
    "Running the login form",
    "Storing browser cookies"
   ],
   "answer": 0,
   "why": "It collects data from several sources for reporting."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You need the average of one column across 500 million rows. Which layout reads less data?",
    "options": [
     "Row oriented",
     "Column oriented",
     "Both read exactly the same"
    ],
    "answer": 1,
    "why": "Only that column has to be read."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

The database behind your checkout has one kind of job. The database behind the quarterly report has another.

{{predict}}

## OLTP: running the business

**Online Transaction Processing** means many small operations: add to cart, take payment, update stock. Each touches a few rows, must be fast and must be correct. Tables are usually normalised, and rows are stored together because you want a whole order at once.

## OLAP: understanding the business

**Online Analytical Processing** means questions over lots of history: sales by region by month. A query may scan millions of rows but only a few columns.

**Column stores** keep each column together. Reading just `amount` and `date` skips everything else, and similar values compress well. ==Row storage suits fetching whole records, column storage suits summarising a few fields==.

## Keep them apart

A heavy report on the live database competes with customers for memory and disk. A first step is to run reports against a **read replica**. As needs grow, copy data into a **warehouse** such as BigQuery, Snowflake or a ClickHouse cluster.

## Moving the data

Classic **ETL** extracts, transforms and then loads. Many teams now load raw data first and transform it inside the warehouse, called **ELT**. Another option is streaming changes from the database log as they happen.

Whichever you choose, the copy lags behind. ==Say how fresh each report is, so nobody mistakes yesterday for now==.

## Shapes for analysis

Warehouses often use a **star schema**: a large fact table of events, such as sales, surrounded by descriptive tables for product, shop and date. A bit of repetition is accepted to make questions simpler.

## Start small

A student project rarely needs a warehouse. One well indexed database, with reports run off peak, goes a long way. Split when measurements show the reports are hurting.
