---
{
 "title": "What the padlock really proves",
 "topic": "TLS certificates and encryption",
 "slug": "tls-certificates-and-encryption",
 "track": "networking",
 "order": 14,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "How can you share a secret with a website you have never met?",
 "byte": "The slow public key maths is used only to get started. A fast shared key does the heavy lifting.",
 "teaser": "Next stop: CDNs.",
 "explain": "how TLS uses certificates and keys",
 "sources": [
  {
   "title": "MDN: Transport Layer Security",
   "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security"
  },
  {
   "title": "IETF RFC 8446: TLS 1.3",
   "url": "https://datatracker.ietf.org/doc/html/rfc8446"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Certificate authority",
   "def": "An organisation that browsers trust to vouch for who controls a domain."
  }
 ],
 "quiz": [
  {
   "q": "Symmetric encryption uses",
   "options": [
    "No key",
    "The same key to encrypt and decrypt",
    "Two unrelated websites"
   ],
   "answer": 1,
   "why": "It is fast and used for the data."
  },
  {
   "q": "A certificate mainly binds",
   "options": [
    "A password to an email",
    "A domain name to a public key",
    "A file to a folder"
   ],
   "answer": 1,
   "why": "A trusted authority signs that link."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A phishing site has a valid certificate for its own domain. Does the padlock appear?",
    "options": [
     "No, never",
     "Only on phones",
     "Yes"
    ],
    "answer": 2,
    "why": "The padlock confirms the connection and domain, not good intentions."
   }
  }
 ],
 "checked": false
}
---

Open wifi, many routers, strangers in between. Yet you type your password. **TLS** is what makes that reasonable.

## Think of a sealed box

Anyone can snap your padlock shut, but only you have the key that opens it. A friend uses it to send you something safely. TLS uses ideas like this to set up a shared secret.

## Two kinds of encryption

**Symmetric:** one shared key, very fast. The problem is getting the key to the other side.

**Asymmetric:** a public key and a private key. Slower, but it lets strangers establish trust. The private key can also **sign** messages, and anyone with the public key can check the signature.

## The handshake in TLS 1.3

1. The browser says hello and sends its part of a key exchange.
2. The server sends its part, its **certificate** and a signature proving it holds the matching private key.
3. Both compute the same session keys, without ever sending them.
4. All further data is encrypted with fast symmetric encryption.

The browser checks that the certificate is signed by a trusted **certificate authority**, matches the domain and has not expired.

{{predict}}

==The padlock means private and unaltered, to the domain shown. It does not mean safe or honest.==

## Try it

Click the padlock or site settings icon and view the certificate: note who issued it and when it expires. Or run `openssl s_client -connect example.com:443` and read the chain.

## In your projects

Get certificates free from Let's Encrypt, or let your host manage them. ==Renew automatically==, because an expired certificate takes a site down as surely as a crash. Never write your own encryption, and never switch off certificate checking to make an error disappear. That "temporary" line has a habit of reaching production.
