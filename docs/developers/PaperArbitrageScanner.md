---
title: Paper Arbitrage Scanner
---

This example scans supplied quotes for cross-exchange price differences. It buys
at one venue's ask, sells at another venue's bid, and subtracts the configured
trading fees. It is a paper-only scanner: it does not fetch live prices, connect
to exchanges, or place orders.

Run the built-in sample from the repository root:

```bash
npm run arbitrage:paper
```

To scan quotes from a JSON file, pass its path and, optionally, a minimum
expected net profit per unit:

```bash
npm run arbitrage:paper -- quotes.json 1
```

Each quote must include an exchange name, a symbol, a bid, an ask, and a trading
fee in basis points (`100` basis points = `1%`):

```json
[
  {
    "exchange": "Venue A",
    "symbol": "BTC/USDT",
    "bid": 60000,
    "ask": 60010,
    "feeBps": 10
  },
  {
    "exchange": "Venue B",
    "symbol": "BTC/USDT",
    "bid": 60200,
    "ask": 60210,
    "feeBps": 10
  }
]
```

The estimate excludes order-book depth, slippage, transfer and withdrawal
costs, latency, inventory constraints, and failed or partial fills. A positive
estimate is not a guarantee of profit and should not be treated as a trade
instruction.
