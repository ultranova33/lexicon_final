---
{
 "title": "One computer, thousands of doors",
 "topic": "Ports and sockets",
 "slug": "ports-and-sockets",
 "track": "networking",
 "order": 16,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your laptop runs a browser, a game and a chat app. How does each packet find the right one?",
 "byte": "An IP address finds the machine. A port number finds the program on it.",
 "teaser": "Next stop: HTTP/2 and HTTP/3, and why newer web connections feel quicker.",
 "explain": "how ports and sockets deliver data to the right program",
 "sources": [
  {
   "title": "takeUforward: ports and sockets",
   "url": "https://takeuforward.org/blogs/computer-networks/ports-and-sockets-in-networking"
  }
 ],
 "glossary": [
  {
   "term": "Port",
   "def": "A number from 0 to 65535 that identifies a program's endpoint."
  },
  {
   "term": "Socket",
   "def": "A program's handle for one end of a network conversation."
  }
 ],
 "quiz": [
  {
   "q": "What does \"address already in use\" usually mean?",
   "options": [
    "Your IP address is wrong",
    "The cable is unplugged",
    "Another program is listening on that port"
   ],
   "answer": 2,
   "why": "Two programs normally cannot listen on the same port."
  },
  {
   "q": "Which port does HTTPS use by default?",
   "options": [
    "443",
    "22",
    "25"
   ],
   "answer": 0,
   "why": "Port 22 is SSH and port 25 is mail transfer."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You open the same website in two browser tabs. How are the replies kept apart?",
    "options": [
     "The server sends them to different computers",
     "Each connection uses a different source port",
     "Only one tab can load at a time"
    ],
    "answer": 1,
    "why": "The pair of addresses and ports is unique for every connection."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Think of an IP address as the address of a hostel. It gets the letter to the building, but not to the right room. ==A port number is the room number==: it tells the operating system which program should receive the data.

{{predict}}

## Well known numbers

Some ports are agreed in advance, so clients know where to knock:

- 80 for HTTP and 443 for HTTPS
- 22 for SSH
- 53 for DNS
- 5432 for PostgreSQL

A server **listens** on a port and waits. A client picks a temporary port for itself, called an ephemeral port, and connects.

## What a socket is

A **socket** is what your code reads from and writes to. For a server it goes roughly like this: create a socket, bind it to a port, listen, then accept connections. Each accepted connection gets its own socket.

That is why one web server on port 443 can talk to thousands of visitors at once. ==A TCP connection is identified by four values: source address, source port, destination address and destination port==. Change any one and it is a different conversation.

## The error you will meet

Start your app twice and the second copy fails with "address already in use". Find the culprit:

```
lsof -i :3000          # macOS and Linux
netstat -ano           # Windows
```

## localhost and 0.0.0.0

A server bound to `127.0.0.1` accepts connections only from the same machine. Bound to `0.0.0.0`, it accepts them on every network interface. Many "it works on my laptop but my phone cannot reach it" problems come down to this, or to a firewall.

## Habit worth keeping

Open only the ports you need. Every listening port is a door somebody might try, and a database that listens to the whole internet is a classic way to lose data.
