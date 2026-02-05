import { Card, CardContent } from "@/components/ui/card";
import { useExpenses } from "@/features/expenses/useExpenses";

export default function ExpenseSummary() {
  const { byCategory } = useExpenses();

  // Guard: handle empty / undefined data
  if (!byCategory || Object.keys(byCategory).length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No expenses recorded yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <header>
          <h3 className="text-sm font-medium">Expense breakdown</h3>
          <p className="text-xs text-muted-foreground">
            Where your money went this month
          </p>
        </header>

        <div className="divide-y">
          {Object.entries(byCategory).map(([category, amount]) => (
            <div
              key={category}
              className="flex items-center justify-between py-3"
            >
              <span className="text-sm capitalize">{category}</span>
              <span className="text-sm font-medium">
                ₹{amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
