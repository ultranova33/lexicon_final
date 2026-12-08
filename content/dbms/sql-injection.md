---
{
 "title": "When input turns into code",
 "topic": "SQL injection",
 "slug": "sql-injection",
 "track": "dbms",
 "order": 17,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A login box asks for your name. What if you type a piece of SQL instead?",
 "byte": "Parameterised queries keep data and commands apart, which stops injection.",
 "teaser": "Next stop: composite and covering indexes.",
 "explain": "how SQL injection works and how to prevent it",
 "sources": [
  {
   "title": "OWASP: SQL injection prevention",
   "url": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
  }
 ],
 "glossary": [
  {
   "term": "Injection",
   "def": "Input that is interpreted as part of a command."
  },
  {
   "term": "Prepared statement",
   "def": "A query whose structure is fixed before values are supplied."
  }
 ],
 "quiz": [
  {
   "q": "What is the main defence?",
   "options": [
    "Parameterised queries",
    "A longer password box",
    "Hiding the error page"
   ],
   "answer": 0,
   "why": "The driver sends values separately from the query text."
  },
  {
   "q": "Why give the app's database user limited rights?",
   "options": [
    "It makes queries prettier",
    "It limits damage if something goes wrong",
    "It removes the need for backups"
   ],
   "answer": 1,
   "why": "An account that cannot drop tables cannot be tricked into it."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A query is built as \"... WHERE name = '\" + input + \"'\". The input is  x' OR '1'='1 . What happens?",
    "options": [
     "Nothing is returned",
     "The database politely refuses",
     "The condition becomes true for every row"
    ],
    "answer": 2,
    "why": "The quote closes the string and the rest becomes logic."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**SQL injection** happens when a program glues user input into a query string. The database cannot tell which parts you wrote and which parts a stranger typed.

{{predict}}

## The classic mistake

```
query = "SELECT * FROM users WHERE name = '" + name + "'"
```

If `name` is `asha`, all is well. If it is `x' OR '1'='1`, the query now says: name is x, or one equals one. Every row matches. Other inputs can read hidden tables or change data.

## The fix

Send the query and the values separately:

```
db.query("SELECT * FROM users WHERE name = $1", [name])
```

The database learns the shape of the query first. The value can only ever be a value, whatever characters it contains. ==Parameterised queries are the real cure, not clever filtering of quotes==.

Good query builders and ORMs do this for you, until you drop into raw string building inside them.

## What parameters cannot do

You cannot pass a table or column name as a parameter. If users choose the sort column, check their choice against a fixed list:

```
const allowed = { price: 'price', date: 'placed_on' };
const column = allowed[input] ?? 'placed_on';
```

## Layers of safety

- Give the application an account with only the rights it needs.
- Show users a plain error and log the details privately.
- Never store passwords as plain text, so a leak is less harmful.
- Keep database ports closed to the public internet.

==Treat every value from outside as untrusted==, including headers, cookies and data you saved earlier that came from a user.

## Why escaping by hand fails

People try replacing quote marks themselves and miss a case: numbers that need no quotes, unusual character sets, or a second query built later from stored text. Parameters avoid the whole contest, because the value is never read as SQL at all.

## Test responsibly

Practise on deliberately vulnerable training apps that you run yourself. Probing a site you do not own, even out of curiosity, is illegal in many places.
