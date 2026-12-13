'use strict';

const assert = require('assert');
const { findOpportunities } = require('./arbitrage-bot');

const quotes = [
  { exchange: 'A', symbol: 'X/Y', bid: 99, ask: 100, feeBps: 10 },
  { exchange: 'B', symbol: 'X/Y', bid: 102, ask: 103, feeBps: 10 },
];

const [opportunity] = findOpportunities(quotes);
assert.strictEqual(opportunity.buyExchange, 'A');
assert.strictEqual(opportunity.sellExchange, 'B');
assert(Math.abs(opportunity.netProfitPerUnit - 1.798) < 1e-10);
assert.strictEqual(findOpportunities(quotes, 2).length, 0);
assert.strictEqual(findOpportunities([quotes[0], { ...quotes[1], bid: 100 }]).length, 0);
assert.throws(() => findOpportunities([{ ...quotes[0], ask: 98 }]), /valid bid\/ask/);

console.log('Arbitrage scanner tests passed.');
