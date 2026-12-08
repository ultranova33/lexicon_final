---
{
 "title": "Sign in without sharing your password",
 "topic": "OAuth and OpenID Connect",
 "slug": "oauth-and-openid-connect",
 "track": "networking",
 "order": 25,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "An app wants your calendar. Would you give it your email password?",
 "byte": "OAuth grants limited access. OpenID Connect adds proof of who you are.",
 "teaser": "That is the end of the networking line. Try a revision round.",
 "explain": "how OAuth and OpenID Connect let apps access accounts safely",
 "sources": [
  {
   "title": "OAuth 2.0 overview",
   "url": "https://oauth.net/2/"
  }
 ],
 "glossary": [
  {
   "term": "Scope",
   "def": "A named permission an app asks for."
  },
  {
   "term": "ID token",
   "def": "A signed token from OpenID Connect that says who signed in."
  }
 ],
 "quiz": [
  {
   "q": "What is OAuth mainly about?",
   "options": [
    "Encrypting hard drives",
    "Compressing images",
    "Authorisation, granting access"
   ],
   "answer": 2,
   "why": "Identity is added by OpenID Connect."
  },
  {
   "q": "What does PKCE protect against?",
   "options": [
    "A stolen authorisation code being exchanged by someone else",
    "Slow Wi-Fi",
    "Weak screen brightness"
   ],
   "answer": 0,
   "why": "Only the app that started the flow knows the secret verifier."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "An app asks only to read your calendar. Can its access token delete your email?",
    "options": [
     "Yes, tokens allow everything",
     "No, it is limited to the granted scope",
     "Only if you restart your phone"
    ],
    "answer": 1,
    "why": "Scopes limit what the token can do."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

**OAuth 2.0** lets you give one application limited access to your account at another, without telling it your password.

{{predict}}

## The players

- **You**, the owner of the data.
- **The app** that wants access.
- **The authorisation server**, such as Google's sign in page.
- **The API** that holds the data.

## The authorisation code flow

1. The app sends you to the authorisation server, listing the **scopes** it wants.
2. You sign in there and approve.
3. You are sent back to the app with a short lived **code**.
4. The app exchanges the code for an **access token**.
5. It calls the API with that token.

==Your password is typed only on the provider's page==, never into the app.

With **PKCE**, the app creates a random secret first and proves it knows it when exchanging the code. A thief who intercepts the code cannot use it. Modern guidance recommends it for apps of all kinds.

## Where OpenID Connect fits

An access token says "the holder may read the calendar". It does not reliably tell the app who you are. **OpenID Connect** adds an **ID token** with the user's identity. "Sign in with Google" is built on it.

==OAuth answers what an app may do, OpenID Connect answers who signed in==.

## Mistakes to avoid

- Register exact redirect addresses, never loose patterns.
- Send a `state` value and check it on return, to block forged responses.
- Verify an ID token's signature, issuer, audience and expiry.
- Ask for the smallest scopes you need.

## Tokens expire on purpose

Access tokens are usually short lived. A **refresh token** lets the app get a new one without asking you to sign in again. Refresh tokens are powerful, so store them carefully and let users revoke an app's access from their account page.

## Advice

Do not write this from scratch. Use a well maintained library or identity service, and spend your effort on deciding what each signed in user is allowed to do.
