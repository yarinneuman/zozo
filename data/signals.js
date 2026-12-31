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
 "updatedAt": "2026-12-31T22:28:32+02:00",
 "asOf": "2026-12-30",
 "universe": "S&P 500",
 "gate": {
  "streak": 2,
  "met": false,
  "candles": [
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
   }
  ],
  "source": "Yahoo Finance"
 },
 "scanned": 0,
 "failed": 0,
 "items": []
};
