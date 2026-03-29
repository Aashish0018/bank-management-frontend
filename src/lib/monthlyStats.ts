import type { Transaction } from "../types";

function isCurrentMonth(iso: string): boolean {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const n = new Date();
  return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth();
}

export function monthlyIncomeExpense(txs: Transaction[]): { income: number; expenses: number } {
  let income = 0;
  let expenses = 0;
  for (const tx of txs) {
    if (!isCurrentMonth(tx.createdAt)) continue;
    if (tx.amount >= 0) income += tx.amount;
    else expenses += Math.abs(tx.amount);
  }
  return { income, expenses };
}
