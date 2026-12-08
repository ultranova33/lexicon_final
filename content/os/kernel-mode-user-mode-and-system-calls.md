---
{
 "title": "The line your program cannot cross",
 "topic": "Kernel mode, user mode and system calls",
 "slug": "kernel-mode-user-mode-and-system-calls",
 "track": "os",
 "order": 1,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Your buggy program crashed. Why did the whole laptop not go down with it?",
 "byte": "Even printing \"hello\" ends with your program asking the kernel for help.",
 "teaser": "Next stop: the life of a process.",
 "explain": "why system calls exist and how they work",
 "sources": [
  {
   "title": "Linux man pages: syscalls",
   "url": "https://man7.org/linux/man-pages/man2/syscalls.2.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Kernel",
   "def": "The core of the operating system that controls hardware."
  }
 ],
 "quiz": [
  {
   "q": "A system call is",
   "options": [
    "A controlled request from a program to the kernel",
    "A phone call",
    "A type of loop"
   ],
   "answer": 0,
   "why": "It is the doorway between the two modes."
  },
  {
   "q": "Why have two modes?",
   "options": [
    "To make code longer",
    "To use more memory",
    "To protect the system from faulty or hostile programs"
   ],
   "answer": 2,
   "why": "One program cannot freely damage others."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A user program tries to write directly to the disk controller. What happens?",
    "options": [
     "It succeeds",
     "The disk is erased",
     "The hardware blocks it with a fault"
    ],
    "answer": 2,
    "why": "Privileged operations are not allowed in user mode."
   }
  }
 ],
 "checked": false
}
---

Hundreds of programs share one machine. If any of them could touch any memory or device, one bug would sink everything.

## Think of a bank

Customers stay on their side of the counter. To move money, you fill in a request and a staff member, who has access, does it after checking. The counter is the **system call**.

## Two modes

The processor runs in at least two privilege levels.

- **User mode:** your applications. They cannot run privileged instructions or touch hardware directly.
- **Kernel mode:** the operating system core, with full access.

==This separation is enforced by the processor itself==, not by good manners.

## A system call, step by step

1. Your program calls a library function such as `write`.
2. The library places a call number and arguments where the kernel expects them.
3. A special instruction switches the processor into kernel mode at a fixed entry point.
4. The kernel ==checks the arguments==, does the work and returns a result.
5. The processor goes back to user mode.

{{predict}}

Common calls: `open`, `read`, `write`, `fork`, `execve`, `mmap`, `exit`.

## It is not free

Switching modes costs time. That is why libraries **buffer** output: `printf` usually collects text and makes one `write` instead of one per character.

## Try it

On Linux, run `strace ls` and watch every system call a simple command makes. Then run `strace -c ls` for a count summary. On Windows, the Process Monitor tool from Sysinternals shows file and registry activity.

## Why you should care

When a program is slow, thousands of tiny reads or writes may be the reason, and batching them helps. When it fails with "permission denied", that is the kernel refusing at the doorway. Containers also lean on this boundary: they ==share the host's kernel==, unlike virtual machines which run their own. That is why containers start quickly, and also why a kernel flaw matters so much.
