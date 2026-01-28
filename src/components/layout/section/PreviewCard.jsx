import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PreviewCard({className = ""}) {
  return (
    <Card
      className={`
        w-90 ${className}
        transition-transform duration-300 ease-out
        hover:-translate-y-1
        hover:rotate-[0.4deg]
        will-change-transform`}

    >
      <CardHeader className="pb-4">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          This month
        </CardTitle>

        <div className="mt-2 flex justify-between items-center">
          <span className="text-sm">Salary</span>
          <span className="font-semibold text-green-600">+ ₹28,000</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex justify-between">
          <span className="text-sm">Rent</span>
          <span className="font-medium">₹12,000</span>
        </div>

        <div className="flex justify-between">
          <span className="text-sm">Phone & Internet</span>
          <span className="font-medium">₹1,099</span>
        </div>

        <div className="flex justify-between">
          <span className="text-sm">Food & groceries</span>
          <span className="font-medium">₹4,250</span>
        </div>

        <div className="flex justify-between">
          <span className="text-sm">Transport</span>
          <span className="font-medium">₹1,600</span>
        </div>

        <div className="flex justify-between text-red-500">
          <span className="text-sm">Subscriptions & movies</span>
          <span className="font-medium">₹1,980</span>
        </div>

        <div className="pt-3 border-t">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Most overspending came from late-night food orders and forgotten
            subscriptions.
          </p>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className="text-xs text-muted-foreground">
            Saved this month
          </span>
          <span className="text-sm font-semibold text-green-600">₹3,200</span>
        </div>
      </CardContent>
    </Card>
  );
}
