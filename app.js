const form = document.querySelector('#budget-form');
const result = document.querySelector('#result');
const money = value => new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(value);

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const budget = DailyBudget.calculateBudget(
      Number(document.querySelector('#budget').value),
      Number(document.querySelector('#spent').value),
      Number(document.querySelector('#days').value)
    );
    if (budget.overBudget > 0) {
      result.innerHTML = `<h2>預算狀況</h2><p class="alert">已超出預算 ${money(budget.overBudget)}</p><p>目前支出 ${money(budget.spent)}，原訂總預算 ${money(budget.totalBudget)}。</p>`;
    } else {
      const extra = budget.unallocated ? `<p class="note">每日上限先抓整數，尚有 ${money(budget.unallocated)} 可彈性分配。</p>` : '';
      result.innerHTML = `<h2>剩餘預算</h2><p class="big">${money(budget.remaining)}</p><p>接下來 ${budget.daysLeft} 天，每日建議上限 <strong>${money(budget.dailyLimit)}</strong></p>${extra}`;
    }
  } catch (error) {
    result.innerHTML = `<p class="alert" role="alert">${error.message}</p>`;
  }
});
