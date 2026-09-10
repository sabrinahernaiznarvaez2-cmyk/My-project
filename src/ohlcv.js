const BASE_URL = "https://api.binance.com/api/v3/klines";

const VALID_INTERVALS = new Set([
  "1m", "3m", "5m", "15m", "30m",
  "1h", "2h", "4h", "6h", "8h", "12h",
  "1d", "3d", "1w", "1M",
]);

/**
 * Fetches OHLCV candles from Binance's public REST API (no API key required).
 * @param {Object} opts
 * @param {string} opts.symbol - Trading pair, e.g. "BTCUSDT".
 * @param {string} [opts.interval="1h"] - Candle interval.
 * @param {number} [opts.limit=500] - Number of candles (max 1000).
 * @returns {Promise<Array<{openTime: number, open: number, high: number, low: number, close: number, volume: number, closeTime: number}>>}
 */
export async function getOHLCV({ symbol, interval = "1h", limit = 500 }) {
  if (!symbol) throw new Error("symbol is required, e.g. 'BTCUSDT'");
  if (!VALID_INTERVALS.has(interval)) {
    throw new Error(`invalid interval "${interval}", expected one of ${[...VALID_INTERVALS].join(", ")}`);
  }
  if (limit < 1 || limit > 1000) {
    throw new Error("limit must be between 1 and 1000");
  }

  const url = new URL(BASE_URL);
  url.searchParams.set("symbol", symbol.toUpperCase());
  url.searchParams.set("interval", interval);
  url.searchParams.set("limit", String(limit));

  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Binance API error ${res.status}: ${body}`);
  }

  const raw = await res.json();
  return raw.map(([openTime, open, high, low, close, volume, closeTime]) => ({
    openTime,
    open: Number(open),
    high: Number(high),
    low: Number(low),
    close: Number(close),
    volume: Number(volume),
    closeTime,
  }));
}
