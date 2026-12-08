---
{
 "title": "Design video streams and feeds",
 "topic": "Design video streaming and a news feed",
 "slug": "design-video-streaming-and-a-news-feed",
 "track": "sd",
 "order": 28,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "A creator with ten million followers posts. Do you write ten million feeds?",
 "byte": "Your video player is quietly changing quality every few seconds.",
 "teaser": "Next stop: design a checkout and payment flow.",
 "explain": "adaptive streaming, and fan out on write against read",
 "sources": [
  {
   "title": "MDN: Live streaming web audio and video",
   "url": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Audio_and_video_delivery/Live_streaming_web_audio_and_video"
  },
  {
   "title": "GeeksforGeeks: Netflix style system design",
   "url": "https://www.geeksforgeeks.org/system-design/system-design-netflix-a-complete-architecture/"
  }
 ],
 "sourced": true,
 "glossary": [
  {
   "term": "Fan out",
   "def": "Sending one new item to many places."
  }
 ],
 "quiz": [
  {
   "q": "Videos are served from a CDN to",
   "options": [
    "Make them longer",
    "Deliver from places close to viewers",
    "Encrypt the database"
   ],
   "answer": 1,
   "why": "Less delay and less load on your servers."
  },
  {
   "q": "Adaptive streaming works by",
   "options": [
    "Sending one huge file",
    "Splitting video into segments at several qualities",
    "Lowering screen brightness"
   ],
   "answer": 1,
   "why": "The player picks the next segment to suit the network."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "For an account with millions of followers, which is usually cheaper?",
    "options": [
     "Fetch it when followers open their feed",
     "Delete the post",
     "Copy the post into every feed at once"
    ],
    "answer": 0,
    "why": "One post, merged at read time, avoids millions of writes."
   }
  }
 ],
 "checked": false
}
---

Two popular questions that share an idea: ==do work early so that reading is cheap==.

## Video: prepare once, watch many times

1. Upload the original to object storage.
2. A queue triggers workers that **transcode** it into several resolutions.
3. Each version is cut into short segments with a playlist file.
4. A CDN serves segments from locations near viewers.
5. The player measures speed and picks a quality for each next segment.

Standards such as HLS and DASH work this way.

## Think of a newspaper

**Fan out on write** delivers a copy to every door each morning: reading is instant, delivery is heavy. **Fan out on read** keeps one stack at the shop and you collect: posting is cheap, reading takes work.

## The feed

For ordinary users, push new post IDs into followers' feed lists in a cache. For accounts with huge followings, do not push; pull their recent posts when the feed is opened and merge. ==This hybrid is the usual answer.==

{{predict}}

Store only IDs in feeds, and fetch post details separately, so an edit or delete is made once.

## Try it

Open a video site, open the browser Network tab and watch segment requests arrive. Then throttle the network to slow speed and see the requested quality drop.

## Where candidates slip

Transcoding during the upload request keeps the user waiting and fails if the connection drops. Accept the file, queue the work and show a processing state.

## What strong answers add

Use cursor pagination, "posts before this one", because page numbers shift as new posts arrive. Ranking can be a separate step that orders a few hundred candidates. View counts can be approximate and updated in batches. Say what happens to a brand new user with an empty feed, and how deleted or blocked content is filtered out when the feed is read.
