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
 "updatedAt": "2026-12-24T21:28:20+02:00",
 "fearGreed": {
  "score": 54.3,
  "rating": "neutral",
  "timestamp": "2026-12-24T19:09:48+00:00",
  "previousClose": 48.7,
  "oneWeekAgo": 37.4,
  "oneMonthAgo": 11,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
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
   },
   {
    "date": "2026-12-22",
    "open": 728.9,
    "close": 728.7
   },
   {
    "date": "2026-12-23",
    "open": 728.51,
    "close": 734.44
   }
  ],
  "streak": 0,
  "lastClose": 734.44,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 734.44
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 734.44
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 734.44
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 734.44
  }
 ]
};
