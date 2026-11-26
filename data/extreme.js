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
 "updatedAt": "2026-11-26T16:30:44+02:00",
 "fearGreed": {
  "score": 15,
  "rating": "extreme fear",
  "timestamp": "2026-11-26T01:59:59+00:00",
  "previousClose": 15.2,
  "oneWeekAgo": 15.9,
  "oneMonthAgo": 29.8,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
   {
    "date": "2026-11-16",
    "open": 749.66,
    "close": 739.95
   },
   {
    "date": "2026-11-17",
    "open": 738.39,
    "close": 732.44
   },
   {
    "date": "2026-11-18",
    "open": 733.37,
    "close": 730.2
   },
   {
    "date": "2026-11-19",
    "open": 737.46,
    "close": 715.87
   },
   {
    "date": "2026-11-20",
    "open": 713.56,
    "close": 689.81
   },
   {
    "date": "2026-11-23",
    "open": 724.33,
    "close": 722.29
   },
   {
    "date": "2026-11-24",
    "open": 715.15,
    "close": 718.78
   },
   {
    "date": "2026-11-25",
    "open": 703.2,
    "close": 716.7
   }
  ],
  "streak": 0,
  "lastClose": 716.7,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 716.7
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 716.7
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 716.7
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 716.7
  }
 ]
};
