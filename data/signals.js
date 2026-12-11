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
 "updatedAt": "2026-12-11T08:29:29+02:00",
 "asOf": "2026-12-10",
 "universe": "S&P 500",
 "gate": {
  "streak": 1,
  "met": false,
  "candles": [
   {
    "date": "2026-12-01",
    "open": 735.52,
    "close": 739.05
   },
   {
    "date": "2026-12-02",
    "open": 737.95,
    "close": 738.86
   },
   {
    "date": "2026-12-03",
    "open": 733.1,
    "close": 739.18
   },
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
   }
  ],
  "source": "Yahoo Finance"
 },
 "scanned": 0,
 "failed": 0,
 "items": []
};
