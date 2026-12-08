// node scripts/test-streak.cjs
const assert = require('node:assert');
const { evaluate } = require('../design/streak.js');

const today = new Date(2026, 11, 13); // Sunday 13 Dec 2026, week starts Mon 7 Dec
const days = (...d) => new Set(d.map(n => `2026-12-${String(n).padStart(2, '0')}`));

let r = evaluate(days(5, 6, 7, 9, 10, 11, 12), today); // missed Tue 8
assert.strictEqual(r.streak, 7, 'one miss is covered');
assert.strictEqual(r.freezeUsedOn, '2026-12-08');

r = evaluate(days(5, 6, 7, 9, 11, 12), today); // missed 8 and 10
assert.strictEqual(r.streak, 2, 'second miss in the same week breaks the streak');
assert.strictEqual(r.freezeUsedOn, '2026-12-08', 'freeze stays used for the week');

r = evaluate(days(1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12), today); // missed Sun 6, belongs to previous week
assert.strictEqual(r.streak, 11);
assert.strictEqual(r.freezeUsedOn, null, 'new week has a fresh freeze');

r = evaluate(days(11, 12), today);
assert.strictEqual(r.streak, 2, 'today unread does not break or use anything');
assert.strictEqual(r.freezeUsedOn, null);

assert.strictEqual(evaluate(new Set(), today).streak, 0);
console.log('streak tests passed');
