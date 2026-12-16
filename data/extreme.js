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
 "updatedAt": "2026-12-16T17:40:18+02:00",
 "fearGreed": {
  "score": 22.1,
  "rating": "extreme fear",
  "timestamp": "2026-12-16T15:36:26+00:00",
  "previousClose": 22.1,
  "oneWeekAgo": 27.9,
  "oneMonthAgo": 31.1,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
   {
    "date": "2026-12-04",
    "open": 734.11,
    "close": 728.08
   },
   {
    "date": "2026-12-07",
    "open": 724.86,
    "close": 721.14
   },
   {
    "date": "2026-12-08",
    "open": 722.79,
    "close": 724.36
   },
   {
    "date": "2026-12-09",
    "open": 722.22,
    "close": 724.75
   },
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
   }
  ],
  "streak": 2,
  "lastClose": 688.57,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 688.57
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 688.57
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 688.57
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 688.57
  }
 ]
};
