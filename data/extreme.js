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
 "updatedAt": "2027-01-01T22:45:04+02:00",
 "fearGreed": {
  "score": 40.7,
  "rating": "fear",
  "timestamp": "2027-01-01T01:00:00+00:00",
  "previousClose": 40.8,
  "oneWeekAgo": 52.4,
  "oneMonthAgo": 32.5,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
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
   },
   {
    "date": "2026-12-24",
    "open": 736.62,
    "close": 740.23
   },
   {
    "date": "2026-12-28",
    "open": 736.55,
    "close": 738.58
   },
   {
    "date": "2026-12-29",
    "open": 737.67,
    "close": 736.27
   },
   {
    "date": "2026-12-30",
    "open": 736.42,
    "close": 729.61
   },
   {
    "date": "2026-12-31",
    "open": 728.3,
    "close": 723.41
   }
  ],
  "streak": 3,
  "lastClose": 723.41,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 723.41
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 723.41
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 723.41
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 723.41
  }
 ]
};
