---
{
 "title": "Shipping the app with its surroundings",
 "topic": "Containers, namespaces and cgroups",
 "slug": "containers-namespaces-and-cgroups",
 "track": "os",
 "order": 24,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "It works on your laptop and fails on the server. What if you shipped the laptop?",
 "byte": "A container is an ordinary process with a restricted view of the system.",
 "teaser": "Next stop: debugging a slow Linux server.",
 "explain": "how containers isolate processes and how they differ from VMs",
 "sources": [
  {
   "title": "Google Cloud: containers vs VMs",
   "url": "https://cloud.google.com/discover/containers-vs-vms"
  },
  {
   "title": "Microsoft Learn: containers vs virtual machines",
   "url": "https://learn.microsoft.com/en-us/virtualization/windowscontainers/about/containers-vs-vm"
  }
 ],
 "glossary": [
  {
   "term": "Namespace",
   "def": "A kernel feature that limits what a process can see."
  },
  {
   "term": "cgroup",
   "def": "A kernel feature that limits what a process can use."
  }
 ],
 "quiz": [
  {
   "q": "What do containers on one Linux host share?",
   "options": [
    "The same process list view",
    "The kernel",
    "Nothing at all"
   ],
   "answer": 1,
   "why": "That makes them light and also means weaker isolation than VMs."
  },
  {
   "q": "You delete a container that saved files only inside itself. The files are",
   "options": [
    "Safe for ever",
    "Emailed to you",
    "Gone"
   ],
   "answer": 2,
   "why": "Keep data in a volume or an external store."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A container is limited to 512 MB and its program tries to use 1 GB. What is likely?",
    "options": [
     "The process is killed for running out of memory",
     "It borrows from other containers",
     "The limit doubles"
    ],
    "answer": 0,
    "why": "The kernel enforces the limit."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **container** packages your program with its libraries and settings so it behaves the same everywhere.

{{predict}}

## Not a small computer

A container is a normal process on the host, with two kinds of fence:

- **Namespaces** decide what it can see: its own process list, network and file system view.
- **cgroups** decide how much it can use: processor, memory and I/O.

==Containers share the host's kernel, VMs bring their own==. That makes containers start in moments and stay small.

## Images and containers

An **image** is the packaged, read only template, built in layers. A **container** is a running instance of it.

```
FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
```

Copying the package files first lets Docker reuse the installed layer when only your code changes.

## State lives elsewhere

Containers are meant to be replaced. Files written inside vanish with them. ==Put anything you must keep in a volume or a database==.

## Many containers

One tool runs containers; an **orchestrator** such as Kubernetes decides where they run, restarts failed ones and scales them. For a small project, Docker Compose is usually enough.

## Safety

Sharing a kernel means a kernel flaw affects everyone. So:

- Do not run as root inside the container.
- Use small, trusted base images and update them.
- Never bake passwords or keys into an image; anyone with the image can read them.
- Set memory limits so one leak cannot starve the host.

## A useful comparison

Think of flats in one building. Each flat has its own door and its own meter, yet everyone shares the foundations and the water main. A virtual machine is closer to a separate house with its own foundations: sturdier walls between neighbours, and more material to build it.

## On Windows and macOS

Linux containers need a Linux kernel, so desktop tools quietly run a lightweight virtual machine and put your containers inside it. The two ideas often work together rather than compete.
