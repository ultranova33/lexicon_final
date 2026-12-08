---
{
 "title": "Small numbers, big job",
 "topic": "File descriptors and redirection",
 "slug": "file-descriptors-and-redirection",
 "track": "os",
 "order": 19,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your server logs say: too many open files. You opened no files. Did you?",
 "byte": "A network connection, a pipe and a file are all just numbers to your program.",
 "teaser": "Next stop: stack and heap, where your variables live.",
 "explain": "what file descriptors are and how redirection uses them",
 "sources": [
  {
   "title": "AlgoMaster: fork, exec, wait and exit",
   "url": "https://algomaster.io/learn/operating-systems/fork-exec-wait-exit"
  },
  {
   "title": "Operating Systems: Three Easy Pieces",
   "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  },
  {
   "title": "Linux manual: open",
   "url": "https://man7.org/linux/man-pages/man2/open.2.html"
  }
 ],
 "glossary": [
  {
   "term": "File descriptor",
   "def": "A small number a process uses to refer to an open file or stream."
  },
  {
   "term": "Redirection",
   "def": "Pointing a program's input or output somewhere else."
  }
 ],
 "quiz": [
  {
   "q": "Which descriptor number is standard error?",
   "options": [
    "0",
    "1",
    "2"
   ],
   "answer": 2,
   "why": "0 is input and 1 is output."
  },
  {
   "q": "What does  command > out.txt  change?",
   "options": [
    "Where standard output goes",
    "The program's source code",
    "Your password"
   ],
   "answer": 0,
   "why": "The shell points descriptor 1 at the file before starting the program."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A server opens a connection per request and never closes any. What happens eventually?",
    "options": [
     "Connections close themselves instantly",
     "It hits the open file limit and new ones fail",
     "The numbers go negative"
    ],
    "answer": 1,
    "why": "Each open connection holds a descriptor."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

When a process opens something, the kernel hands back a small whole number, a **file descriptor**. The program reads and writes using that number.

{{predict}}

## Everything looks alike

Files, pipes, terminals and sockets all use descriptors. That uniformity is why `read` and `write` work on so many things.

Every process normally starts with three:

- 0, standard input
- 1, standard output
- 2, standard error

## Redirection

The shell can repoint these before the program starts:

```
sort < names.txt > sorted.txt
node app.js > app.log 2>&1
cat app.log | grep ERROR
```

`2>&1` means send errors where output is going. The order of redirections matters. ==The program does not know or care where its output really goes==, which is why small tools combine so well.

## Keep errors separate

Write results to standard output and complaints to standard error. Then someone can save your output to a file and still see problems on screen.

## Leaks

Each process has a limit on open descriptors. Code that opens files or connections without closing them works fine in testing, then fails after hours in production with "too many open files".

Use constructs that close automatically, such as `with` in Python or `try`-with-resources in Java. ==Whatever you open, make sure every path closes it==, including the error path.

## Look inside

On Linux:

```
ls -l /proc/<pid>/fd
ulimit -n
lsof -p <pid>
```

The first shows what a process holds, the second the limit in your shell. If the count only ever climbs, you have a leak. Raising the limit buys time but does not fix the cause.

## Sockets count too

On a busy server most descriptors are network connections rather than files. Each client, database connection and log file takes one. When you estimate the limit you need, count all of them, with room to spare for a traffic spike.

## One subtlety

Writing to a file may only reach the kernel's memory buffer at first. If data must survive a power cut, ask for it to be flushed to disk, as databases do.
