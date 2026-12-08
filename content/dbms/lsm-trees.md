---
{
 "title": "Never overwrite, tidy up later",
 "topic": "LSM trees",
 "slug": "lsm-trees",
 "track": "dbms",
 "order": 21,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "Some databases swallow millions of writes by refusing to edit anything in place.",
 "byte": "An LSM tree buffers writes in memory, then flushes them as sorted files.",
 "teaser": "Next stop: connection pooling.",
 "explain": "why LSM trees are fast to write and what reading costs",
 "sources": [
  {
   "title": "Understanding LSM trees and storage engines",
   "url": "https://levelup.gitconnected.com/building-a-database-from-scratch-understanding-lsm-trees-and-storage-engines-part-1-c84118cb6bb0"
  },
  {
   "title": "How databases use a write-ahead log",
   "url": "https://notnullpratik.dev/blog/wal-databases"
  }
 ],
 "glossary": [
  {
   "term": "Memtable",
   "def": "The sorted in-memory buffer for new writes."
  },
  {
   "term": "Compaction",
   "def": "Merging sorted files and discarding old versions."
  }
 ],
 "quiz": [
  {
   "q": "Where does a new write go first, besides the log?",
   "options": [
    "The oldest file",
    "An in-memory table",
    "A printed report"
   ],
   "answer": 1,
   "why": "It is flushed to disk later in sorted order."
  },
  {
   "q": "What helps a read skip files that cannot contain a key?",
   "options": [
    "A longer key",
    "A second keyboard",
    "A Bloom filter"
   ],
   "answer": 2,
   "why": "It can say definitely not here, or maybe here."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A key is updated three times. Right after, how many versions may exist on disk and memory?",
    "options": [
     "Several, until compaction removes old ones",
     "Always exactly one",
     "None"
    ],
    "answer": 0,
    "why": "Updates add new entries rather than editing old ones."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A **B-tree** updates pages where they sit. That suits many workloads, but heavy random writing means jumping around the disk. A **log-structured merge (LSM) tree** takes another route.

{{predict}}

## The write path

1. Append the change to a log, for safety.
2. Insert it into a sorted table in memory, the **memtable**.
3. When it fills, write it to disk as an immutable sorted file, often called an **SSTable**.

==Writes become sequential, which is why LSM trees absorb them so well==.

## The read path

A key might be in the memtable or in any of several files. The database checks from newest to oldest and stops at the first hit. To avoid opening every file, each usually has a **Bloom filter**, a small structure that can say "definitely not here".

## Deletes and compaction

Files are never edited, so a delete writes a marker called a **tombstone**. In the background, **compaction** merges files, keeps the newest version of each key and drops what is dead.

## The trade-off

- Writes are cheap.
- Reads may check several places.
- Compaction uses disk and processor time, and rewrites data more than once.

==You trade some read and background work for fast writes==. Tuning compaction is largely about balancing those three costs.

## Where you meet it

Apache Cassandra, RocksDB, LevelDB and several time series and wide column stores use LSM designs. Many relational databases rely mainly on B-trees.

## Picture a study desk

New notes go on a loose pad. When the pad is full you file the pages, sorted, as a new folder. Every so often you merge folders and throw away outdated pages. Writing is instant, while finding an old note may mean opening more than one folder.

## Choosing

For an event log or sensor stream that writes constantly and mostly reads recent data, LSM is a natural fit. For lots of varied reads with in place updates, a B-tree often behaves more predictably. Test with your own pattern rather than a headline benchmark.
