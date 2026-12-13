'use strict';

const fs = require('fs');

const demoQuotes = [
  { exchange: 'Venue A', symbol: 'DEMO/QUOTE', bid: 99.8, ask: 100, feeBps: 10 },
  { exchange: 'Venue B', symbol: 'DEMO/QUOTE', bid: 102, ask: 102.2, feeBps: 10 },
];

function findOpportunities(quotes, minimumProfitPerUnit = 0) {
  if (!Array.isArray(quotes)) {
    throw new TypeError('quotes must be an array');
  }
  if (!Number.isFinite(minimumProfitPerUnit) || minimumProfitPerUnit < 0) {
    throw new RangeError('minimumProfitPerUnit must be a non-negative number');
  }

  quotes.forEach((quote) => {
    if (
      !quote ||
      typeof quote.exchange !== 'string' ||
      typeof quote.symbol !== 'string' ||
      !Number.isFinite(quote.bid) ||
      !Number.isFinite(quote.ask) ||
      !Number.isFinite(quote.feeBps) ||
      quote.bid <= 0 ||
      quote.ask < quote.bid ||
      quote.feeBps < 0 ||
      quote.feeBps >= 10000
    ) {
      throw new TypeError('each quote needs an exchange, symbol, valid bid/ask, and feeBps');
    }
  });

  const opportunities = [];
  for (const buy of quotes) {
    for (const sell of quotes) {
      if (buy.symbol !== sell.symbol || buy.exchange === sell.exchange) continue;

      const buyCostPerUnit = buy.ask * (1 + buy.feeBps / 10000);
      const sellProceedsPerUnit = sell.bid * (1 - sell.feeBps / 10000);
      const netProfitPerUnit = sellProceedsPerUnit - buyCostPerUnit;
      if (netProfitPerUnit <= minimumProfitPerUnit) continue;

      opportunities.push({
        symbol: buy.symbol,
        buyExchange: buy.exchange,
        sellExchange: sell.exchange,
        buyCostPerUnit,
        sellProceedsPerUnit,
        netProfitPerUnit,
        netReturnPercent: (netProfitPerUnit / buyCostPerUnit) * 100,
      });
    }
  }

  return opportunities.sort((a, b) => b.netProfitPerUnit - a.netProfitPerUnit);
}

if (require.main === module) {
  const [quotesFile, minimumProfitArg] = process.argv.slice(2);
  const quotes = quotesFile
    ? JSON.parse(fs.readFileSync(quotesFile, 'utf8'))
    : demoQuotes;
  const minimumProfitPerUnit =
    minimumProfitArg === undefined ? 0 : Number(minimumProfitArg);
  const opportunities = findOpportunities(quotes, minimumProfitPerUnit);
  console.log('Paper trading only — no exchange connection or orders are made.');
  console.log(JSON.stringify(opportunities, null, 2));
}

module.exports = { findOpportunities };
