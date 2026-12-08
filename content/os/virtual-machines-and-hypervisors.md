---
{
 "title": "A computer inside a computer",
 "topic": "Virtual machines and hypervisors",
 "slug": "virtual-machines-and-hypervisors",
 "track": "os",
 "order": 23,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "A cloud provider rents you a server. It is probably a slice of a bigger one.",
 "byte": "A hypervisor lets several operating systems share one machine, each believing it is alone.",
 "teaser": "Next stop: containers, a lighter kind of isolation.",
 "explain": "how virtual machines and hypervisors work",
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
   "term": "Hypervisor",
   "def": "Software that creates and runs virtual machines."
  },
  {
   "term": "Guest",
   "def": "The operating system inside a virtual machine."
  }
 ],
 "quiz": [
  {
   "q": "What does each virtual machine have of its own?",
   "options": [
    "A complete operating system",
    "Its own physical motherboard",
    "Its own power station"
   ],
   "answer": 0,
   "why": "That is why it is heavier than a container."
  },
  {
   "q": "Which is a bare metal (type 1) hypervisor?",
   "options": [
    "A web browser",
    "One that runs directly on the hardware",
    "A text editor"
   ],
   "answer": 1,
   "why": "Type 2 hypervisors run as programs on a host operating system."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Three virtual machines run on one physical server. One guest crashes. What happens to the other two?",
    "options": [
     "They crash too",
     "They merge into one",
     "They usually keep running"
    ],
    "answer": 2,
    "why": "Each has its own kernel and isolated memory."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **virtual machine (VM)** is a software version of a computer. It has virtual processors, memory, disks and network cards, and runs a full operating system of its own.

{{predict}}

## The hypervisor

The **hypervisor** divides the real hardware among VMs and keeps them apart.

- **Type 1** runs straight on the hardware. Data centres use these, such as KVM, Hyper-V or ESXi.
- **Type 2** runs as an application on your laptop, like VirtualBox.

## How it stays quick

Most guest instructions run directly on the processor. Sensitive operations, such as changing memory mappings, are trapped and handled by the hypervisor. Modern processors have features built for this, so the overhead is modest for many workloads.

## Why use them

- Run Linux on a Windows laptop.
- Pack several services onto one server without letting them interfere.
- Snapshot a machine before a risky change and roll back.
- Move a running workload to different hardware.
- Rent exactly the size you need in the cloud.

==Each VM has its own kernel, which gives strong isolation==.

## The costs

A whole operating system takes gigabytes of disk, a share of memory and some time to boot. Running dozens of tiny services this way wastes resources, which is where containers come in.

## Shared machines, shared limits

Virtual processors are scheduled onto real ones. If the host is oversubscribed, your VM may wait for its turn. In Linux tools this appears as **steal time**: a slow server whose own processes look innocent.

## Try one

Install a hypervisor and a small Linux distribution. Break it, restore the snapshot and break it again. ==A disposable machine is the safest place to learn system administration==.

Remember that a VM still needs updates, firewall rules and backups just like a physical server.
