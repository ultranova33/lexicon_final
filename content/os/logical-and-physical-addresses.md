---
{
 "title": "The address your program sees is not real",
 "topic": "Logical and physical addresses",
 "slug": "logical-and-physical-addresses",
 "track": "os",
 "order": 9,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Two programs both use address 0x4000. Why do they not collide?",
 "byte": "Every memory access your program makes is translated by hardware on the way.",
 "teaser": "Next stop: paging and the TLB.",
 "explain": "how logical addresses become physical ones",
 "sources": [
  {
   "title": "Linux kernel docs: Memory management concepts",
   "url": "https://docs.kernel.org/admin-guide/mm/concepts.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Address space",
   "def": "The range of addresses a process can use."
  }
 ],
 "quiz": [
  {
   "q": "Who translates addresses at run time?",
   "options": [
    "The keyboard",
    "The MMU",
    "The compiler each time you run"
   ],
   "answer": 1,
   "why": "It is hardware inside the processor."
  },
  {
   "q": "External fragmentation means",
   "options": [
    "The disk is full of images",
    "Free memory is split into pieces too small to use",
    "Files are encrypted"
   ],
   "answer": 1,
   "why": "There is enough in total but not in one block."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "With a base of 5000 and a limit of 1000, what does logical address 200 become?",
    "options": [
     "6000",
     "5200",
     "200"
    ],
    "answer": 1,
    "why": "The hardware adds the base after checking the limit."
   }
  }
 ],
 "checked": false
}
---

Your program thinks it has memory all to itself, starting at predictable addresses. That is a useful fiction.

## Think of seat numbers

Every bus has a "seat 12". The number is meaningful only together with which bus you are on. A process's addresses work like that.

## Two kinds of address

A **logical** or **virtual** address is what the program uses. A **physical** address is the actual location in RAM. The **MMU** translates between them on every access.

## The simplest scheme

Give each process a **base** and a **limit** register. The hardware checks that the address is below the limit, then adds the base. An address outside the limit causes a fault.

{{predict}}

This gives two gifts: ==protection==, because a process cannot reach beyond its limit, and ==relocation==, because the program can be loaded anywhere without changing its code.

## The problem with contiguous blocks

As processes come and go, free memory breaks into gaps. A new process may not fit in any single gap, even though the total is enough. This is **external fragmentation**. Placement rules such as first fit, best fit and worst fit only soften it.

**Segmentation** gives separate base and limit pairs for code, data and stack. **Paging** goes further by cutting memory into equal pieces, which is the next stop.

## Try it

Run a small C program that prints the address of a global and a local variable. Run it twice. The addresses may differ between runs because of **address space layout randomisation**, a defence that makes attacks harder to aim. On Linux, `cat /proc/self/maps` shows the layout of a process.

## Why it matters

A "segmentation fault" is the system ==stopping an access you were not allowed to make==. Common causes are a null or dangling pointer and running past the end of an array. The crash is not the enemy: silently corrupting another program would be far worse.
