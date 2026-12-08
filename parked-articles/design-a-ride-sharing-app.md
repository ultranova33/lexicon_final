---
{
 "title": "Design a ride sharing app",
 "topic": "Design a ride sharing app",
 "slug": "design-a-ride-sharing-app",
 "track": "hld",
 "order": 18,
 "level": 3,
 "category": "Case study",
 "minutes": 3,
 "hook": "Thousands of drivers are moving. Which five are near you right now?",
 "byte": "Searching by latitude and longitude with two simple indexes gets slow fast.",
 "teaser": "Next stop: design a checkout and payment flow.",
 "explain": "how to find nearby drivers and match a trip safely",
 "sources": [
  {
   "title": "Wikipedia: Geohash",
   "url": "https://en.wikipedia.org/wiki/Geohash"
  }
 ],
 "sourced": false,
 "glossary": [
  {
   "term": "Geospatial index",
   "def": "A structure for finding things by location."
  }
 ],
 "quiz": [
  {
   "q": "A grid or geohash helps because",
   "options": [
    "You only search nearby cells",
    "It stores photos",
    "It stops traffic"
   ],
   "answer": 0,
   "why": "Most of the city is skipped."
  },
  {
   "q": "Live driver locations are best kept in",
   "options": [
    "The app's icon",
    "A fast in memory store with expiry",
    "Paper"
   ],
   "answer": 1,
   "why": "They change every few seconds and old ones are useless."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Two riders are offered the same driver at once. What must the system guarantee?",
    "options": [
     "The driver is deleted",
     "Only one assignment succeeds",
     "Both get the driver"
    ],
    "answer": 1,
    "why": "Claim the driver with one atomic update."
   }
  }
 ],
 "checked": false
}
---

## Requirements

Riders request a trip. Nearby free drivers are found and offered it. Both see each other move. Then payment. Matching must be quick, and a driver can hold only one trip.

## Estimate

With 100,000 active drivers sending a location every 4 seconds, that is 25,000 writes per second. This shapes the design: location updates need their own fast path.

## Finding who is close

Divide the map into cells. Each driver sits in one cell. To search, look at the rider's cell and its neighbours, then sort by distance. Geohashes, hexagon grids and quadtrees are ways to do this. Redis has built in geospatial commands.

```
GEOADD drivers 77.59 12.97 driver:42
GEOSEARCH drivers FROMLONLAT 77.60 12.96
  BYRADIUS 2 km ASC COUNT 5
```

## Matching

Offer the trip to a good candidate, wait a few seconds, then move to the next. Claim the driver atomically so two requests cannot take the same one.

{{predict}}

## The trip as states

Requested, accepted, arrived, started, completed, cancelled. Store each change with a time, because fares and disputes depend on it.

## Try it

Run Redis locally, add ten points around your college and search within one kilometre.

## Where candidates slip

Writing every location update into the main database is the usual one. Most of those points are useless within seconds. Keep the latest position in memory, and save a thinned trail only for trips in progress. Another slip is offering one trip to every nearby driver at once without saying who wins. Decide that rule and enforce it on the server, not on the phones.

## What strong answers add

Straight line distance is not travel time: a river can make the nearest driver the slowest, so use road estimates for the shortlist. Split the system by city or region, since a rider in Pune never needs drivers in Delhi. Handle a driver who loses signal by letting their location expire. Surge pricing can be a separate service that compares demand and supply per cell.
