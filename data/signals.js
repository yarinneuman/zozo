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
 "updatedAt": "2026-12-03T17:45:37+02:00",
 "asOf": "2026-12-02",
 "universe": "S&P 500",
 "gate": {
  "streak": 0,
  "met": false,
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
  "source": "Yahoo Finance"
 },
 "scanned": 0,
 "failed": 0,
 "items": []
};
