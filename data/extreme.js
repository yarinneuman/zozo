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
 "updatedAt": "2026-12-29T22:41:43+02:00",
 "fearGreed": {
  "score": 48.7,
  "rating": "neutral",
  "timestamp": "2026-12-29T20:39:25+00:00",
  "previousClose": 52.3,
  "oneWeekAgo": 48.9,
  "oneMonthAgo": 29.5,
  "source": "CNN Fear & Greed (production.dataviz.cnn.io)"
 },
 "spy": {
  "candles": [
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
   }
  ],
  "streak": 0,
  "lastClose": 738.58,
  "source": "Yahoo Finance, נרות יומיים של SPY (ימי מסחר שהסתיימו)"
 },
 "active": false,
 "history": [
  {
   "date": "2026-11-23",
   "score": 17.6,
   "streak": 7,
   "spyClose": 722.29,
   "spyNow": 738.58
  },
  {
   "date": "2026-11-20",
   "score": 18.6,
   "streak": 6,
   "spyClose": 689.81,
   "spyNow": 738.58
  },
  {
   "date": "2026-11-19",
   "score": 18.8,
   "streak": 5,
   "spyClose": 715.87,
   "spyNow": 738.58
  },
  {
   "date": "2026-11-18",
   "score": 24.5,
   "streak": 4,
   "spyClose": 730.2,
   "spyNow": 738.58
  }
 ]
};
