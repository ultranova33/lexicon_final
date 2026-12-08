---
{
 "title": "Juggling, thousands of times a second",
 "topic": "Context switching",
 "slug": "context-switching",
 "track": "os",
 "order": 3,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You have one core and fifty programs. How do they all seem to run?",
 "byte": "While switching between tasks, the processor does no useful work for either.",
 "teaser": "Next stop: threads.",
 "explain": "what is saved and restored in a context switch",
 "sources": [
  {
   "title": "Linux man pages: sched overview",
   "url": "https://man7.org/linux/man-pages/man7/sched.7.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Context",
   "def": "The saved state needed to resume a task later."
  }
 ],
 "quiz": [
  {
   "q": "A timer interrupt lets the OS",
   "options": [
    "Format the disk",
    "Set an alarm for the user",
    "Take back the processor from a running task"
   ],
   "answer": 2,
   "why": "This is the basis of preemption."
  },
  {
   "q": "Too many context switches can",
   "options": [
    "Waste processor time",
    "Increase disk size",
    "Add more cores"
   ],
   "answer": 0,
   "why": "Switching is pure overhead."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Why is switching between two processes usually costlier than between two threads of one process?",
    "options": [
     "Processes are always larger files",
     "Threads never run",
     "Threads share an address space"
    ],
    "answer": 2,
    "why": "Changing address space disturbs memory translation caches."
   }
  }
 ],
 "checked": false
}
---

One core runs one instruction stream at a time. The illusion of many comes from switching very fast.

## Think of a chess master

Playing twenty boards, they walk to a board, recall the position, move and walk on. The recalling is necessary but wins nothing by itself.

## What happens

1. Something interrupts the running task: a timer, a system call that blocks, or a device.
2. The kernel saves its registers, program counter and stack pointer.
3. The **scheduler** picks another task.
4. Its saved state is loaded, and the memory map changed if it is a different process.
5. It continues as if nothing had happened.

## Two reasons to switch

**Voluntary:** the task waits for something. **Involuntary:** its time slice ran out or something more important woke up. The second is **preemption**, and it stops one greedy loop from freezing the machine.

{{predict}}

## The hidden cost

Saving registers is quick. The larger cost is often afterwards: ==the new task finds the processor caches full of someone else's data==, and must warm them up again. Address translation entries may also need refilling.

## Try it

On Linux, `vmstat 1` has a `cs` column showing switches per second. `cat /proc/<pid>/status` shows voluntary and involuntary counts for one process. Start a heavy program and watch the numbers move.

## What it means for code

Creating thousands of threads that each wait on a network can spend much effort just switching and holding stacks. Event loops, as in Node.js, and lightweight tasks, such as goroutines in Go or virtual threads in Java, handle ==many waiting jobs with far fewer kernel switches==. For heavy calculation, more threads than cores rarely helps. Measure before changing thread counts, and try a pool sized to the work.
