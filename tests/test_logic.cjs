const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('logic.js', 'utf8'), context);
const calculateBudget = context.DailyBudget.calculateBudget;
const formatTWD = context.DailyBudget.formatTWD;

test('calculates remaining funds and a whole-dollar daily limit', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(calculateBudget(10000, 2000, 3))), {
    totalBudget: 10000, spent: 2000, daysLeft: 3,
    remaining: 8000, overBudget: 0, dailyLimit: 2666, unallocated: 2
  });
});

test('reports overspending without recommending a negative daily budget', () => {
  const result = calculateBudget(5000, 5500, 5);
  assert.equal(result.remaining, -500);
  assert.equal(result.overBudget, 500);
  assert.equal(result.dailyLimit, 0);
});

test('formats amounts with an unambiguous NT$ prefix', () => {
  assert.equal(formatTWD(30000), 'NT$30,000');
  assert.equal(formatTWD(2666), 'NT$2,666');
  assert.equal(formatTWD(0), 'NT$0');
  assert.equal(formatTWD(-500), '-NT$500');
  assert.throws(() => formatTWD(Number.NaN), /金額/);
});

test('rejects invalid inputs', () => {
  assert.throws(() => calculateBudget(-1, 0, 1), /總預算/);
  assert.throws(() => calculateBudget(100, -1, 1), /已花費/);
  assert.throws(() => calculateBudget(100, 0, 0), /剩餘天數/);
});
