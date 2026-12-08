---
{
 "title": "The server is slow. Now what?",
 "topic": "Debugging a slow Linux server",
 "slug": "debugging-a-slow-linux-server",
 "track": "os",
 "order": 25,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Users complain, and you have a terminal. Where do you look first?",
 "byte": "High load does not always mean a busy processor. Work may be stuck waiting for disk.",
 "teaser": "That is the end of the operating systems line. Try a revision round.",
 "explain": "how to find whether a server is short of CPU, memory or disk",
 "sources": [
  {
   "title": "Netflix: Linux performance analysis in 60 seconds",
   "url": "https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55"
  }
 ],
 "glossary": [
  {
   "term": "Load average",
   "def": "Roughly how many tasks are running or waiting to run, averaged over time."
  },
  {
   "term": "Bottleneck",
   "def": "The resource that is limiting everything else."
  }
 ],
 "quiz": [
  {
   "q": "Which command shows free and used memory?",
   "options": [
    "ping",
    "mkdir",
    "free -h"
   ],
   "answer": 2,
   "why": "Look at the available column, not only the free one."
  },
  {
   "q": "Why is little free memory on Linux not automatically a problem?",
   "options": [
    "Spare memory is used as disk cache and can be reclaimed",
    "Memory is unlimited",
    "Linux ignores memory"
   ],
   "answer": 0,
   "why": "The available figure is what matters."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A server shows low CPU use but very high load and slow responses. What is a good suspect?",
    "options": [
     "A processor that is too fast",
     "Processes waiting on disk",
     "A short domain name"
    ],
    "answer": 1,
    "why": "On Linux, tasks stuck in uninterruptible I/O count towards load."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Guessing wastes time. Work through the resources one by one and let the numbers point.

{{predict}}

## First, what changed?

A deployment, a traffic spike, a new scheduled job? Ask before typing anything.

## Look at load and processor

```
uptime
top
```

`uptime` shows load averages over 1, 5 and 15 minutes. Compare with the number of cores: a load of 8 is heavy on 2 cores and light on 32. In `top`, see which processes use the processor, and note the I/O wait figure.

## Memory

```
free -h
vmstat 1
```

Watch **available** memory. If `vmstat` shows steady swapping in and out, the machine is short of memory and everything crawls. Check the system log for the out of memory killer.

## Disk

```
df -h
iostat -x 1
```

A full disk causes strange failures, often from forgotten logs. High waiting times in `iostat` suggest the disk cannot keep up.

## Network and the app

`ss -s` summarises connections. Then read your application's logs and check the services it depends on. A slow database makes a healthy web server look guilty.

==Find the saturated resource before changing anything==.

## Narrow it down

Is every request slow, or only one page? Since when? On one server or all? Each answer cuts the search space.

## A small worked case

A site is slow every night at two. Load is high, processor use is modest and `iostat` shows the disk flat out. A scheduled backup runs at two. Moving it to a quieter hour, or throttling it, fixes the complaint without buying a bigger server. The clue was the timing.

## Fix with care

Restarting may bring quick relief and destroy the evidence. Capture the output first. Change one thing, measure again and write down what you did.

==A short note after each incident saves hours the next time==. Add a monitor for whatever you wish you had been watching, so the next slowdown announces itself before users do.
