// Streak rule: one freeze per Monday-to-Sunday week. It is applied automatically to the
// first missed day of that week, is gone once used, and never carries over.
(function (root) {
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const weekOf = d => key(addDays(d, -((d.getDay() + 6) % 7)));

  function evaluate(readDays, today) {
    const frozen = new Set(), usedWeeks = new Map();
    let run = 0, best = 0;
    const first = [...readDays].sort()[0];
    if (first) {
      const [y, m, d] = first.split('-').map(Number);
      for (let day = new Date(y, m - 1, d); key(day) <= key(today); day = addDays(day, 1)) {
        const k = key(day);
        if (readDays.has(k)) run++;
        else if (k === key(today)) break; // today is not over yet
        else if (run > 0 && !usedWeeks.has(weekOf(day))) { usedWeeks.set(weekOf(day), k); frozen.add(k); }
        else run = 0;
        best = Math.max(best, run);
      }
    }
    return { streak: run, best, frozen, freezeUsedOn: usedWeeks.get(weekOf(today)) || null };
  }

  const api = { evaluate, key, addDays };
  if (typeof module !== 'undefined') module.exports = api; else root.lexStreak = api;
})(this);
