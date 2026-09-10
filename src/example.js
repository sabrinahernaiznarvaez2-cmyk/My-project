import { getOHLCV } from "./ohlcv.js";

const symbol = process.argv[2] || "BTCUSDT";
const interval = process.argv[3] || "1h";
const limit = Number(process.argv[4]) || 10;

const candles = await getOHLCV({ symbol, interval, limit });

console.log(`${symbol} (${interval}) - last ${candles.length} candles:`);
console.table(
  candles.map((c) => ({
    time: new Date(c.openTime).toISOString(),
    open: c.open,
    high: c.high,
    low: c.low,
    close: c.close,
    volume: c.volume,
  }))
);
