import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from './src/utils/settlement.js';

test('replace pending stock with actual sales and include previous due once', () => {
  const group = { balance: 2250, logs: [{ outstanding_amount: 1200 }, { outstanding_amount: 800 }] };
  const result = summarize(group, 1800, { cash: '850', uber: '300', online: '750' });
  assert.deepEqual([result.previous, result.bill, result.paid, result.due], [250, 2050, 1900, 150]);
});

test('full split payment', () => {
  assert.equal(summarize(null, 10000, { cash: 2000, online: 3000, bank: 5000 }).due, 0);
});

test('exact paise and credit', () => {
  assert.equal(summarize(null, 0.30, { cash: '0.1', online: '0.20' }).due, 0);
  assert.equal(summarize({ balance: -5 }, 10, { bank: 6 }).due, -1);
});
