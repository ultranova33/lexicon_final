---
{
 "title": "Three ways to keep bytes",
 "topic": "Object, block and file storage",
 "slug": "object-block-and-file-storage",
 "track": "hld",
 "order": 8,
 "level": 1,
 "category": "Concept",
 "minutes": 3,
 "hook": "Where should a million profile photos live? Not in your database.",
 "byte": "Object storage has no real folders. The slashes are just part of the name.",
 "teaser": "Next stop: caching strategies.",
 "explain": "when to choose object, block or file storage",
 "sources": [
  {
   "title": "AWS: What is object storage",
   "url": "https://aws.amazon.com/what-is/object-storage/"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Metadata",
   "def": "Data about data, such as size, type and owner."
  }
 ],
 "quiz": [
  {
   "q": "A database's own disk is usually",
   "options": [
    "Object storage",
    "A browser cache",
    "Block storage"
   ],
   "answer": 2,
   "why": "It needs fast reads and writes of small pieces."
  },
  {
   "q": "Many servers sharing one folder tree use",
   "options": [
    "Block storage on one machine",
    "File storage",
    "RAM"
   ],
   "answer": 1,
   "why": "A network file system."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Users upload videos that are written once and read many times. Which fits best?",
    "options": [
     "A CPU register",
     "Object storage",
     "A text file in the code"
    ],
    "answer": 1,
    "why": "Cheap, large and reachable over HTTP."
   }
  }
 ],
 "checked": false
}
---

Not all storage behaves alike. Picking the right one saves money and trouble.

## Think of where you keep things

A desk drawer is quick and yours alone. A shared cupboard has shelves and folders that others can open. A courier warehouse takes sealed parcels, gives you a tracking number, and holds almost any amount.

## The three

- **Block storage** gives a raw disk, read and written in blocks. It is fast and usually attached to one machine. Databases like it.
- **File storage** gives folders and files that several machines can share over a network.
- **Object storage** keeps whole objects, each with a key and metadata, fetched through an API. It scales enormously and is cheap per GB, but you replace an object rather than editing its middle.

{{predict}}

## A common design for uploads

Save the file in object storage and keep only its key and details in the database. For large uploads, the server gives the client a short lived signed link, so the file goes straight to storage and never passes through your application server.

```
POST /uploads      -> returns signed URL
PUT  <signed URL>  -> client sends the file
POST /photos       -> server records the key
```

Add a CDN in front for files many people read.

## Try it

Most cloud providers and Supabase offer object storage on a free tier. Upload an image, copy its link, then make the bucket private and watch the link stop working until you create a signed one.

## A mistake to avoid

Saving uploads to the web server's own disk works until you add a second server or redeploy, and then files seem to vanish.

## In a real system

Think about the unglamorous parts: limit file size and type, scan or process uploads in a background job, delete orphaned files, and move old data to cheaper storage classes. Do not make a bucket public just to get something working, because that is a common way private data leaks.
