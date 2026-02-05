import { Card, CardContent } from "@/components/ui/card";

export default function BalanceCard() {
  return (
    <Card>
      <CardContent className="p-6 ">
        <p className="text-sm text-muted-foreground">Total balance</p>

        <div className="mt-2 text-3xl font-semibold">₹17,600</div>

        <p className="mt-1 text-xs text-muted-foreground">This month</p>
      </CardContent>
    </Card>
  );
}
