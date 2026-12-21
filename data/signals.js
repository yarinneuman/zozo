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
 "updatedAt": "2026-12-21T23:35:37+02:00",
 "asOf": "2026-12-21",
 "universe": "S&P 500",
 "gate": {
  "streak": 0,
  "met": false,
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
  "source": "Yahoo Finance"
 },
 "scanned": 0,
 "failed": 0,
 "items": []
};
