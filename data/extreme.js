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
 "updatedAt": "2026-12-03T17:45:37+02:00",
 "fearGreed": {
  "score": 46.6,
  "rating": "neutral",
  "timestamp": "2026-12-03T15:39:23+00:00",
  "previousClose": 32.4,
  "oneWeekAgo": 21.3,
  "oneMonthAgo": 23.5,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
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
   },
   {
    "date": "2026-11-27",
    "open": 725.86,
    "close": 728.32
   },
   {
    "date": "2026-11-30",
    "open": 731.83,
    "close": 732.92
   },
   {
    "date": "2026-12-01",
    "open": 735.52,
    "close": 739.05
   },
   {
    "date": "2026-12-02",
    "open": 737.95,
    "close": 738.86
   }
  ],
  "streak": 0,
  "lastClose": 738.86,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 738.86
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 738.86
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 738.86
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 738.86
  }
 ]
};
