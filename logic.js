(function (root) {
  function calculateBudget(totalBudget, spent, daysLeft) {
    if (!Number.isSafeInteger(totalBudget) || totalBudget < 0) {
      throw new TypeError('總預算請輸入 0 或以上的整數。');
    }
    if (!Number.isSafeInteger(spent) || spent < 0) {
      throw new TypeError('已花費金額請輸入 0 或以上的整數。');
    }
    if (!Number.isSafeInteger(daysLeft) || daysLeft < 1) {
      throw new TypeError('剩餘天數請輸入 1 或以上的整數。');
    }
    const remaining = totalBudget - spent;
    const overBudget = Math.max(0, -remaining);
    const dailyLimit = remaining > 0 ? Math.floor(remaining / daysLeft) : 0;
    const unallocated = remaining > 0 ? remaining % daysLeft : 0;
    return { totalBudget, spent, daysLeft, remaining, overBudget, dailyLimit, unallocated };
  }
  function formatTWD(value) {
    if (!Number.isFinite(value)) {
      throw new TypeError('金額必須是有限數字。');
    }
    const rounded = Math.round(Math.abs(value));
    const sign = value < 0 ? '-' : '';
    return sign + 'NT$' + new Intl.NumberFormat('zh-TW', { maximumFractionDigits: 0 }).format(rounded);
  }

  root.DailyBudget = Object.freeze({ calculateBudget, formatTWD });
})(globalThis);
