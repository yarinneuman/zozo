/* Zozo — MA150 daily screen. Written by the zozo-refresh skill (from ma150-daily-screen).
Schema:
{
  updatedAt: ISO, asOf: "YYYY-MM-DD" (latest completed candle), universe: "S&P 500",
  gate: { streak: int, met: bool, candles: [{ date, open, close }] (newest last), source },
  scanned: int, failed: int,
  items: [{
    ticker, name, sector, price, sma150, distancePct, type: "touch"|"cross",
    marketCap: "2.1T", listedSince: 1980,
    context: { slope: "עולה"|"שטוח"|"יורד", approach: "מלמעלה"|"מלמטה", sma20: "מעל"|"מתחת", sma200: "מעל"|"מתחת", volRatio: 1.3, fromHighPct: -12.4 },
    explanation: string (Hebrew, 2-3 sentences),
    ohlc: [["YYYY-MM-DD", open, high, low, close, volume], ...] (>= 300 rows, oldest first; SMAs computed in the browser)
  }]
}
*/
window.ZOZO = window.ZOZO || {};
ZOZO.signals = {
 "updatedAt": "2026-11-25T17:00:26+02:00",
 "asOf": "2026-11-24",
 "universe": "S&P 500",
 "gate": {
  "streak": 0,
  "met": false,
  "candles": [
   {
    "date": "2026-11-13",
    "open": 760.07,
    "close": 754.37
   },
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
   }
  ],
  "source": "Yahoo Finance"
 },
 "scanned": 0,
 "failed": 0,
 "items": []
};
