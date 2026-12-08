---
{
 "title": "What a file really is",
 "topic": "File systems and inodes",
 "slug": "file-systems-and-inodes",
 "track": "os",
 "order": 13,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "You rename a 10 GB video and it is instant. How?",
 "byte": "In Unix file systems, a file's name is not stored with the file's details.",
 "teaser": "Next stop: disk scheduling.",
 "explain": "what an inode stores and how a path is resolved",
 "sources": [
  {
   "title": "Linux man pages: inode",
   "url": "https://man7.org/linux/man-pages/man7/inode.7.html"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Inode",
   "def": "A record holding a file's details and where its data lives."
  }
 ],
 "quiz": [
  {
   "q": "An inode typically does NOT store",
   "options": [
    "The permissions",
    "The file name",
    "The size"
   ],
   "answer": 1,
   "why": "Names live in directory entries."
  },
  {
   "q": "A directory is essentially",
   "options": [
    "A compressed file",
    "A program",
    "A list of names mapped to inode numbers"
   ],
   "answer": 2,
   "why": "That mapping is how paths are followed."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A file has two hard links and you delete one name. What happens to the data?",
    "options": [
     "It stays, since another name still points to it",
     "It is moved to the cloud",
     "It is erased"
    ],
    "answer": 0,
    "why": "Data is freed when no links and no open handles remain."
   }
  }
 ],
 "checked": false
}
---

A disk is just numbered blocks. A **file system** turns them into files and folders.

## Think of a library catalogue

The catalogue card says who wrote a book, how long it is and which shelf holds it. The title index points to the card. The same card can be listed under two titles.

## The inode

In file systems such as ext4, each file has an **inode** holding size, owner, permissions, timestamps, link count and the locations of data blocks. ==The name is not in it.==

## Directories

A directory maps names to inode numbers. To open `/home/asha/notes.txt`, the system starts at the root, finds `home`, then `asha`, then `notes.txt`, then reads that inode to find the data.

That is why renaming within the same file system is instant: ==only directory entries change==, not the data.

## Links

A **hard link** is another name for the same inode. A **symbolic link** is a small file containing a path, and it can break if the target moves.

{{predict}}

## Surviving a crash

A change may need several writes. **Journalling** records the intended change first, so after a power cut the system can finish or discard it. Often only metadata is journalled by default, so it protects the structure more than your latest edits.

## Try it

Run `ls -li` to see inode numbers. Create `ln a.txt b.txt` and `ln -s a.txt c.txt`, then delete `a.txt` and read the other two. `stat b.txt` shows the link count. `df -i` shows how many inodes remain.

## Surprises explained

A disk can report "no space" while `df -h` shows free room, because ==millions of tiny files used up the inodes==. And deleting a huge log may free nothing while a running program still holds it open. Restart or signal that program. Windows NTFS uses a different structure, a master file table, built on similar ideas.
