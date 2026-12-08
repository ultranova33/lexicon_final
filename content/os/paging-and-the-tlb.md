---
{
 "title": "Memory in equal tiles",
 "topic": "Paging and the TLB",
 "slug": "paging-and-the-tlb",
 "track": "os",
 "order": 10,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "If every address needs a table lookup first, why is your computer not twice as slow?",
 "byte": "A tiny cache of translations does most of the work of finding your data.",
 "teaser": "Next stop: virtual memory and demand paging.",
 "explain": "how page tables and the TLB translate an address",
 "sources": [
  {
   "title": "Linux kernel docs: Page tables",
   "url": "https://docs.kernel.org/mm/page_tables.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Frame",
   "def": "A fixed size slot in physical memory that holds one page."
  }
 ],
 "quiz": [
  {
   "q": "The TLB stores",
   "options": [
    "Whole files",
    "Passwords",
    "Recent page to frame translations"
   ],
   "answer": 2,
   "why": "It saves walking the page table."
  },
  {
   "q": "Paging avoids",
   "options": [
    "External fragmentation",
    "All memory use",
    "The need for RAM"
   ],
   "answer": 0,
   "why": "Any free frame can hold any page."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Pages are 4 KB. How many bits of an address give the position inside a page?",
    "options": [
     "4",
     "32",
     "12"
    ],
    "answer": 2,
    "why": "4 KB is 4096, which is 2 to the power 12."
   }
  }
 ],
 "checked": false
}
---

Instead of giving a process one big block, cut its address space into **pages** and physical memory into **frames** of the same size.

## Think of a scattered book

The chapters of a book are stored on whatever shelves are free, and an index card says where each one is. You still read them in order.

## Translating an address

A logical address splits into two parts:

- the **page number**, which is looked up,
- the **offset**, which is the position inside the page and stays the same.

The **page table** maps page numbers to frame numbers. Physical address equals frame start plus offset.

{{predict}}

## The cost, and the fix

The page table lives in memory, so a naive lookup means an extra memory access. Modern systems use **multilevel** page tables to avoid one enormous table, which can mean several accesses.

The **TLB** is a small, very fast cache of recent translations. A hit skips the walk. A miss walks the table and remembers the result. ==Because programs tend to reuse nearby addresses, hit rates are usually high.==

With a hit ratio h, TLB time t and memory time m, a simple one level model gives: `h(t + m) + (1 - h)(t + 2m)`.

## Entry bits

Each entry also records whether the page is present, writable, accessed or modified. ==These bits give protection== and tell the system what to evict.

Paging still wastes some space inside the last page: **internal fragmentation**.

## Try it

On Linux, `getconf PAGE_SIZE` shows your page size. Then write a program that walks a large two dimensional array by rows and then by columns, and time both. Row order is usually much faster in C, partly because it ==touches each page and cache line fully== before moving on.

## The takeaway

How you walk through memory matters, even when the amount of work looks identical. Databases and numeric libraries arrange data around exactly this.
