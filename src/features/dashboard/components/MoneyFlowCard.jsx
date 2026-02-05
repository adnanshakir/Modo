import { Card, CardContent } from "@/components/ui/card";

export default function MoneyFlowCard() {
  return (
    <Card >
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground">Money flow</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Income</p>
            <p className="text-lg font-medium text-green-600">+ ₹28,000</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">Spent</p>
            <p className="text-lg font-medium text-red-500">− ₹10,400</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
