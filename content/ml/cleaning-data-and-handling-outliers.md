---
{
 "title": "Garbage in, garbage out",
 "topic": "Cleaning data and handling outliers",
 "slug": "cleaning-data-and-handling-outliers",
 "track": "ml",
 "order": 11,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Someone's age is 999. Delete it, fix it, or keep it?",
 "byte": "A missing value is sometimes information in itself.",
 "teaser": "Next stop: scaling, encoding and class imbalance.",
 "explain": "how to handle missing values and outliers without fooling yourself",
 "sources": [
  {
   "title": "scikit-learn: Imputation",
   "url": "https://scikit-learn.org/stable/modules/impute.html"
  },
  {
   "title": "pandas: Working with missing data",
   "url": "https://pandas.pydata.org/docs/user_guide/missing_data.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Imputation",
   "def": "Filling a missing value with an estimate."
  }
 ],
 "quiz": [
  {
   "q": "The imputer should learn its fill value from",
   "options": [
    "The training data only",
    "The test data only",
    "All data including the future"
   ],
   "answer": 0,
   "why": "Otherwise information leaks."
  },
  {
   "q": "An outlier should be",
   "options": [
    "Investigated before deciding",
    "Always kept unchanged",
    "Always deleted"
   ],
   "answer": 0,
   "why": "It may be an error or the most important case."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Salaries include one value a hundred times larger than the rest. Which summary is least affected?",
    "options": [
     "The mean",
     "The sum",
     "The median"
    ],
    "answer": 2,
    "why": "The middle value barely moves."
   }
  }
 ],
 "checked": false
}
---

Much of real machine learning work happens before any model: making the data believable.

## Think of cooking

The best recipe cannot rescue rotten vegetables. But not every odd looking vegetable is rotten.

## Look first

```
import pandas as pd
df = pd.read_csv("students.csv")
df.info()
print(df.describe())
print(df.isna().sum())
print(df.duplicated().sum())
```

Check types, ranges, units, spellings of categories ("CSE", "cse", "C.S.E") and duplicates.

## Missing values

Ask **why** they are missing. Options: drop rows or columns, fill with the median or most common value, estimate from other features, or add a flag saying it was missing. ==The reason matters==: people with high income skipping that field is not random.

## Outliers

Spot them with plots, or rules such as values beyond 1.5 times the **interquartile range** from the quartiles.

{{predict}}

Then decide: a typing error can be fixed or removed. A genuine extreme may need a log transform, capping, or a robust model. In fraud detection, ==the outliers are the very thing you are looking for==.

## Keep it repeatable

Do cleaning in code, never by editing the file by hand. Keep the raw data untouched, and put fitted steps inside a pipeline so training and live predictions are treated identically.

## Try it

Take any public CSV file. Write down five problems you find before fixing any. Fix them in a script, and print the row count after each step so you know what you lost.

## A mistake to avoid

Cleaning the test data using knowledge you gained by studying it quietly makes your score look better. Decide the rules from the training data, write them down, and apply the same rules everywhere without peeking.

## The honesty check

==Record every choice.== Dropping all rows with any gap can remove a particular group of people and quietly bias the model. Compare who is in the data before and after cleaning. If the two look different, say so in your report, because your results now describe a different population.
