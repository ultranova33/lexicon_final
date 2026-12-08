---
{
 "title": "Guessing tomorrow from yesterday",
 "topic": "Time series forecasting",
 "slug": "time-series-forecasting",
 "track": "ml",
 "order": 23,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "How much milk should the shop order for Friday? The past has a rhythm.",
 "byte": "Shuffling time series data lets a model peek at the future.",
 "teaser": "Next stop: recommender systems.",
 "explain": "how to forecast with trend, season and honest testing",
 "sources": [
  {
   "title": "Forecasting: Principles and Practice",
   "url": "https://otexts.com/fpp3/"
  }
 ],
 "glossary": [
  {
   "term": "Trend",
   "def": "A long term rise or fall."
  },
  {
   "term": "Seasonality",
   "def": "A pattern that repeats at a fixed interval."
  }
 ],
 "quiz": [
  {
   "q": "Higher sales every weekend are an example of",
   "options": [
    "Seasonality",
    "Leakage",
    "Overfitting"
   ],
   "answer": 0,
   "why": "The pattern repeats weekly."
  },
  {
   "q": "What is a good simple baseline for weekly patterns?",
   "options": [
    "A random number",
    "The value from the same day last week",
    "Zero"
   ],
   "answer": 1,
   "why": "A model should beat it to be worth using."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You split daily sales randomly into train and test. Why is the test score misleading?",
    "options": [
     "There are too few days",
     "Random splits delete data",
     "The model learns from days after the ones it predicts"
    ],
    "answer": 2,
    "why": "In real use the future is unknown."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **time series** is a value recorded over time: daily orders, hourly temperature, monthly users. Order matters.

{{predict}}

## Look at it first

Plot it. You will usually see some of:

- **Trend**: a slow rise or fall.
- **Seasonality**: patterns that repeat by hour, week or year.
- **Events**: festivals, sales, outages.
- **Noise**: the part nothing explains.

## Beat the naive forecast

The simplest guess is "same as yesterday", or "same as last week". ==Always compare with a naive baseline==, because it is often surprisingly hard to beat.

## Methods

- **Moving averages** and **exponential smoothing** weigh recent values.
- **ARIMA** models relate a value to its own past values and errors.
- **Regression or tree models** use lag features, such as sales 7 days ago, plus calendar columns.

## Test like the real world

Train on the past, predict the next block, then move forward and repeat:

```
train: Jan to Jun   test: Jul
train: Jan to Jul   test: Aug
```

==Never let training data come from after the period you are testing==. The same applies to features: a rolling average must use only earlier values.

## Report uncertainty

A forecast of "120 litres" hides how sure you are. "Between 100 and 145" lets the shop decide how much risk of running out it accepts. Uncertainty grows the further ahead you look.

## Festivals move

Calendar effects are not always on fixed dates. Diwali falls on different days each year, so a model that only looks at the day number will be puzzled. Adding a column such as days until the next festival gives it the clue directly.

## Things that break it

A new competitor or a lockdown changes the rules, and history stops being a guide. Track the error over time and retrain or rethink when it climbs.

Also record missing days correctly. No data is not the same as zero sales, and confusing them teaches the model strange habits.
