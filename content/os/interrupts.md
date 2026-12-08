---
{
 "title": "Tap on the shoulder",
 "topic": "Interrupts",
 "slug": "interrupts",
 "track": "os",
 "order": 16,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "You press a key while a video plays. How does a busy processor notice?",
 "byte": "Hardware does not wait to be asked. It interrupts, and the processor responds.",
 "teaser": "Next stop: how separate processes share information.",
 "explain": "how interrupts let hardware get the processor's attention",
 "sources": [
  {
   "title": "Operating Systems: Three Easy Pieces",
   "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
  }
 ],
 "glossary": [
  {
   "term": "Interrupt",
   "def": "A signal that makes the processor pause and handle an event."
  },
  {
   "term": "Handler",
   "def": "The kernel code that runs for a particular interrupt."
  }
 ],
 "quiz": [
  {
   "q": "What happens just before an interrupt handler runs?",
   "options": [
    "The disk is erased",
    "All programs restart",
    "The processor saves where it was"
   ],
   "answer": 2,
   "why": "It must be able to resume exactly where it left off."
  },
  {
   "q": "What lets the operating system take the processor back from a program that never yields?",
   "options": [
    "A timer interrupt",
    "A mouse click only",
    "A polite message"
   ],
   "answer": 0,
   "why": "The timer fires regularly and hands control to the kernel."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A processor keeps asking the keyboard \"any key yet?\" millions of times. What is the problem?",
    "options": [
     "Keys stop working",
     "It wastes time that could run other work",
     "The keyboard overheats"
    ],
    "answer": 1,
    "why": "This is polling. An interrupt lets the processor get on with other things."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A processor runs one stream of instructions. Meanwhile the keyboard, network card and disk have news at unpredictable moments. Checking each of them over and over, called **polling**, wastes effort.

{{predict}}

## The interrupt

Instead, the device raises a signal. The processor:

1. Finishes its current instruction.
2. Saves its place.
3. Switches to kernel mode.
4. Looks up the right **handler** in a table.
5. Runs it, then returns to what it was doing.

The interrupted program usually has no idea it happened.

## Keep handlers short

While a handler runs, other events may have to wait. So the kernel often does the urgent part immediately, such as taking data off the network card, and schedules the slower processing for later. ==A good handler does the minimum now and defers the rest==.

## Three kinds you will hear about

- **Hardware interrupts** from devices.
- **Exceptions**, raised by the running instruction, such as dividing by zero or touching a page that is not in memory.
- **System calls**, where a program deliberately traps into the kernel to ask for a service.

## The heartbeat

A **timer interrupt** fires regularly. Even if your program is stuck in an endless loop, the timer hands control back to the scheduler, which can run something else. ==The timer is what makes preemptive multitasking possible==.

## When polling wins

On a very fast network card, millions of packets a second would mean millions of interrupts, and the machine would spend its life switching. Drivers then mix the two: take one interrupt, then poll for a while until things calm down.

## See it

On Linux, `cat /proc/interrupts` shows counts per device and per processor. Move the mouse or download a file, run it again and watch which numbers jump.

The idea shows up in your own code too. Event handlers and callbacks follow the same pattern: do not keep asking, react when told.
