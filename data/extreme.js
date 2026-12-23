/* Zozo — extreme-condition buy signal. Written by the zozo-refresh skill (from spy-fear-greed-alert).
Schema:
{
  updatedAt: ISO,
  fearGreed: { score: 0-100, rating, timestamp, previousClose, oneWeekAgo, oneMonthAgo, source },
  spy: { candles: [{ date, open, close }] (newest last, ~8), streak: int, lastClose, source },
  active: bool (streak >= 3 && score < 25),
  history: [{ date, score, streak, spyClose, spyNow }]  // every day the signal fired, newest first
}
*/
window.ZOZO = window.ZOZO || {};
ZOZO.extreme = {
 "updatedAt": "2026-12-23T21:31:01+02:00",
 "fearGreed": {
  "score": 50.7,
  "rating": "neutral",
  "timestamp": "2026-12-23T19:20:46+00:00",
  "previousClose": 44.1,
  "oneWeekAgo": 28.2,
  "oneMonthAgo": 14.9,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
   {
    "date": "2026-12-10",
    "open": 717.96,
    "close": 703.5
   },
   {
    "date": "2026-12-11",
    "open": 702.84,
    "close": 705.29
   },
   {
    "date": "2026-12-14",
    "open": 707.55,
    "close": 697.43
   },
   {
    "date": "2026-12-15",
    "open": 701.15,
    "close": 688.57
   },
   {
    "date": "2026-12-16",
    "open": 691.9,
    "close": 696.15
   },
   {
    "date": "2026-12-17",
    "open": 704.91,
    "close": 719.14
   },
   {
    "date": "2026-12-18",
    "open": 716.97,
    "close": 727.39
   },
   {
    "date": "2026-12-21",
    "open": 731.34,
    "close": 731.48
   }
  ],
  "streak": 0,
  "lastClose": 731.48,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 731.48
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 731.48
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 731.48
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 731.48
  }
 ]
};
