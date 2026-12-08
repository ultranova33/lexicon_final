---
{
 "title": "How a new program is born",
 "topic": "Fork, exec and zombie processes",
 "slug": "fork-exec-and-zombie-processes",
 "track": "os",
 "order": 18,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You type ls and press Enter. Your shell does something odd: it copies itself first.",
 "byte": "fork makes a copy of the process. exec replaces the copy with a new program.",
 "teaser": "Next stop: file descriptors, the numbers behind every open file.",
 "explain": "how fork, exec and wait create and clean up processes",
 "sources": [
  {
   "title": "AlgoMaster: fork, exec, wait and exit",
   "url": "https://algomaster.io/learn/operating-systems/fork-exec-wait-exit"
  }
 ],
 "glossary": [
  {
   "term": "Zombie",
   "def": "A finished process whose parent has not yet collected its result."
  },
  {
   "term": "Orphan",
   "def": "A running process whose parent has exited."
  }
 ],
 "quiz": [
  {
   "q": "What does fork return in the child?",
   "options": [
    "The parent's memory size",
    "Zero",
    "A new file"
   ],
   "answer": 1,
   "why": "The parent receives the child's process ID instead."
  },
  {
   "q": "What does exec do?",
   "options": [
    "Creates two children",
    "Deletes the program file",
    "Replaces the current process image with a new program"
   ],
   "answer": 2,
   "why": "The process ID stays the same."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A child finishes but its parent never calls wait. What remains?",
    "options": [
     "A zombie entry in the process table",
     "A second running copy",
     "Nothing at all"
    ],
    "answer": 0,
    "why": "The kernel keeps the exit status until someone collects it."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

On Unix systems, starting a program takes two steps that sound strange at first.

{{predict}}

## Fork

`fork()` creates a near identical copy of the calling process. Both continue from the same line. The only way to tell them apart is the return value:

```
pid = fork();
if (pid == 0) {
    execvp("ls", args);   // child
} else {
    waitpid(pid, 0, 0);   // parent
}
```

Copying all memory would be slow, so the kernel shares pages and copies one only when either side writes to it. This is **copy on write**.

## Exec

`exec` throws away the child's code and data and loads a new program in the same process. ==Fork creates a process, exec changes what it runs==. The gap between them lets the shell set things up, such as redirecting output to a file.

## Wait

When a child ends, the kernel keeps its exit status until the parent collects it with `wait`. Until then the child is a **zombie**: it uses no processor and almost no memory, but it occupies a slot in the process table.

A few short lived zombies are normal. Thousands mean the parent has a bug. You cannot kill a zombie, because it is already dead; ==fix or restart the parent so the status gets collected==.

## Orphans

If the parent exits first, the child keeps running and is adopted by an init like process, which will wait for it later.

## Exit codes

By convention, zero means success and anything else means failure. Scripts and build pipelines rely on this, so make your programs return a failing code when they fail.

## Why you should care

Web servers pre-fork worker processes, shells build pipelines this way and containers need a first process that reaps children. In Python or Node you use higher level functions, yet the same life cycle runs underneath.
