---
{
 "title": "Who runs next",
 "topic": "CPU scheduling",
 "slug": "cpu-scheduling",
 "track": "os",
 "order": 5,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A two second job is stuck behind a two hour job. Whose fault is that?",
 "byte": "Running the shortest job first gives the lowest average wait, if only we knew job lengths.",
 "teaser": "Next stop: race conditions.",
 "explain": "how common scheduling algorithms behave",
 "sources": [
  {
   "title": "Linux man pages: sched overview",
   "url": "https://man7.org/linux/man-pages/man7/sched.7.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Waiting time",
   "def": "Time a process spends ready but not running."
  }
 ],
 "quiz": [
  {
   "q": "Round robin gives each process",
   "options": [
    "The processor until it finishes",
    "A priority from its name",
    "A fixed time slice in turn"
   ],
   "answer": 2,
   "why": "Then it goes to the back of the queue."
  },
  {
   "q": "Starvation can happen with",
   "options": [
    "Round robin",
    "A single process",
    "Strict priority scheduling"
   ],
   "answer": 2,
   "why": "Low priority work may never get a turn."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Jobs of 24, 3 and 3 units arrive together and run first come first served in that order. Average waiting time?",
    "options": [
     "30",
     "17",
     "3"
    ],
    "answer": 1,
    "why": "Waits are 0, 24 and 27, which average to 17."
   }
  }
 ],
 "checked": false
}
---

Many processes are ready. One core is free. The **scheduler** chooses, and the choice shapes how the system feels.

## Think of a photocopy shop

Serve in arrival order and the person with one page waits behind someone with a thesis. Serve small jobs first and the thesis may wait all day.

## The classic algorithms

- **FCFS:** arrival order. Simple, but one long job delays all: the **convoy effect**.
- **SJF:** shortest next. Lowest average waiting time, but lengths must be guessed.
- **SRTF:** a preemptive form that switches if a shorter job arrives.
- **Priority:** most important first.
- **Round robin:** each gets a time slice, then rejoins the queue.
- **Multilevel feedback queue:** several queues, moving tasks between them based on behaviour.

{{predict}}

With the order 3, 3, 24 the waits become 0, 3 and 6, an average of 3.

## The measures

Waiting time, turnaround time (arrival to finish), response time (arrival to first run) and throughput. ==No algorithm wins on all of them.==

## The time slice

In round robin, too long a slice behaves like FCFS. Too short and the system mostly switches. ==The slice should be much larger than the switch cost.==

Priority systems often use **aging**, slowly raising the priority of tasks that have waited long, to prevent starvation.

## Try it

Write a tiny simulator: a list of arrival and burst times, then print a Gantt style timeline for FCFS, SJF and round robin. Check one by hand, since exams love this. On Linux, try `nice -n 10 yourprogram` to lower its priority.

## Real schedulers

Modern kernels are more subtle than textbooks. Linux aims to share processor time fairly among ordinary tasks and offers separate real time classes. The same ideas appear in job queues and web servers: short requests stuck behind long ones is a convoy effect, and the fix is often ==separate queues for separate kinds of work==.
