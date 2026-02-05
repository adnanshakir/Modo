import { mockExpenses } from "@/data/mockExpenses";

export function useExpenses() {
  const expenses = mockExpenses;

  const totalSpent = expenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const biggestLeak = Object.entries(byCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return {
    expenses,
    totalSpent,
    byCategory,
    biggestLeak,
  };
}
