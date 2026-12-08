---
{
 "title": "The life of a running program",
 "topic": "Process lifecycle and the PCB",
 "slug": "process-lifecycle-and-the-pcb",
 "track": "os",
 "order": 2,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "One program on disk, five windows open. How many things is that?",
 "byte": "A finished child process can linger as a \"zombie\" until its parent collects the result.",
 "teaser": "Next stop: context switching.",
 "explain": "the states a process moves through",
 "sources": [
  {
   "title": "Linux man pages: fork",
   "url": "https://man7.org/linux/man-pages/man2/fork.2.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Process",
   "def": "A program in execution, with its own memory and resources."
  }
 ],
 "quiz": [
  {
   "q": "The PCB stores",
   "options": [
    "The program's source code",
    "The kernel's information about a process",
    "Your photos"
   ],
   "answer": 1,
   "why": "State, registers, memory details and more."
  },
  {
   "q": "In Unix, fork()",
   "options": [
    "Creates a child copy of the calling process",
    "Ends the system",
    "Deletes a file"
   ],
   "answer": 0,
   "why": "Both then continue from the same point."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A process asks to read a file from disk. Which state does it usually enter?",
    "options": [
     "Running",
     "Terminated",
     "Waiting"
    ],
    "answer": 2,
    "why": "It cannot continue until the data arrives."
   }
  }
 ],
 "checked": false
}
---

A program is a file. A **process** is that program alive: its code, its memory, its open files and its position in execution.

## Think of a patient at a clinic

New, waiting to be seen, being seen, waiting for a test result, then discharged. The file kept at reception holds everything needed to continue where things stopped.

## The states

1. **New:** being created.
2. **Ready:** could run, waiting for a processor.
3. **Running:** on a processor now.
4. **Waiting** or blocked: waiting for something, such as disk or network.
5. **Terminated:** finished.

A running process goes back to ready when its time slice ends, and to waiting when it asks for something slow. ==When the wait is over it becomes ready, not running.==

{{predict}}

## The Process Control Block

For each process the kernel keeps a **PCB**: process ID, state, saved registers and program counter, scheduling priority, memory mappings, open files and accounting. ==This is what makes pausing and resuming possible.==

## Birth and death in Unix

`fork()` creates a child. `exec` replaces its program with another. The parent calls `wait` to collect the exit status. A finished child not yet collected is a **zombie**: it uses no processor, only a table entry. If the parent dies first, the **orphan** is adopted by another process.

```
pid_t p = fork();
if (p == 0) execlp("ls", "ls", NULL);
else wait(NULL);
```

## Try it

Run `ps aux` or `top` on Linux and read the STAT column: R is running or ready, S is sleeping, Z is zombie. On Windows, Task Manager's Details tab lists process IDs.

## In practice

Your shell does this fork and exec dance for every command. Servers sometimes start several worker processes so ==one crash does not take the others down==, since each has separate memory. The price is more memory and the need for explicit communication between them.
