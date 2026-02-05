import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { useExpenses } from "@/features/expenses/useExpenses";

export default function MoneyLeakInsight() {
  const { biggestLeak } = useExpenses();

  // Guard: no data yet
  if (!biggestLeak) return null;

  const [category, amount] = biggestLeak;

  return (
    <Card className="border-red-500/20 bg-red-500/5">
      <CardContent className="p-6 space-y-3">
        <div className="flex items-center gap-2 text-red-600">
          <AlertTriangle className="h-4 w-4" />
          <h3 className="text-sm font-medium">Money leak</h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Most of your spending came from{" "}
          <span className="font-medium text-foreground">
            {category}
          </span>
          , adding up to ₹{amount.toLocaleString()} this month.
        </p>
      </CardContent>
    </Card>
  );
}
