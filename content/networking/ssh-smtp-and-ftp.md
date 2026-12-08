---
{
 "title": "Three old protocols still working hard",
 "topic": "SSH, SMTP and FTP",
 "slug": "ssh-smtp-and-ftp",
 "track": "networking",
 "order": 12,
 "level": 2,
 "category": "Concept",
 "minutes": 3,
 "hook": "You push code and send mail every day. What actually carries them?",
 "byte": "Plain FTP sends your password in readable text.",
 "teaser": "Next stop: firewalls and VPNs.",
 "explain": "what SSH, SMTP and FTP are each for",
 "sources": [
  {
   "title": "IETF RFC 4251: SSH protocol architecture",
   "url": "https://datatracker.ietf.org/doc/html/rfc4251"
  },
  {
   "title": "IETF RFC 5321: SMTP",
   "url": "https://datatracker.ietf.org/doc/html/rfc5321"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Key pair",
   "def": "A private key you keep and a public key you share."
  }
 ],
 "quiz": [
  {
   "q": "SMTP is used mainly to",
   "options": [
    "Assign IP addresses",
    "Send and relay email",
    "Browse web pages"
   ],
   "answer": 1,
   "why": "Reading your inbox usually uses IMAP."
  },
  {
   "q": "A safer replacement for plain FTP is",
   "options": [
    "SFTP",
    "ARP",
    "HTTP without encryption"
   ],
   "answer": 0,
   "why": "SFTP runs over SSH."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "You copy your public SSH key to a server. What must never leave your machine?",
    "options": [
     "The server's name",
     "The private key",
     "The public key"
    ],
    "answer": 1,
    "why": "Anyone with the private key can log in as you."
   }
  }
 ],
 "checked": false
}
---

Not everything is a web page. These three do remote control, mail and file transfer.

## Think of three services

A locked service door into your building, a postal sorting office, and a goods counter. Each has its own rules.

## SSH

**Secure Shell** gives an encrypted terminal on another machine, on port 22 by default. You can log in with a password, but a **key pair** is better. The server keeps your public key and your machine proves it holds the private one. ==The private key never travels.== The first time you connect, SSH shows the server's fingerprint. If it later changes unexpectedly, SSH warns you, because someone may be in the middle. Git often uses SSH to push code.

{{predict}}

## SMTP

**Simple Mail Transfer Protocol** moves mail from your client to your provider and between providers. It does not fetch your inbox: that is **IMAP** or POP. SMTP was designed when people trusted each other, so extra DNS records named **SPF**, **DKIM** and **DMARC** now help receivers check that mail really came from your domain.

## FTP

**File Transfer Protocol** uses one connection for commands and another for data. ==Plain FTP is not encrypted.== Use **SFTP**, which runs over SSH, or FTPS, which adds TLS.

## Try it

Create a key with `ssh-keygen -t ed25519`, add the public half to your GitHub account and run `ssh -T git@github.com`. For mail, open any message, choose "show original" and find the SPF and DKIM results.

## Good habits

Protect private keys with a passphrase and never commit them to a repository. On servers, disable password login and direct root login once keys work. If your app sends mail, use a mail service and set up SPF, DKIM and DMARC, otherwise ==your messages may land in spam== or be rejected, however good your code is.
