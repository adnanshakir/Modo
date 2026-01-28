import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function PreviewLeakCard({ className = ""}) {
  return (
    <Card className={`w-90 bg-gray-200/40 h-102 ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Spending patterns
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span>Late night orders</span>
          <span className="text-red-500">₹1,450</span>
        </div>

        <div className="flex justify-between">
          <span>Unused subscriptions</span>
          <span className="text-red-500">₹980</span>
        </div>

        <div className="flex justify-between">
          <span>Impulse buys</span>
          <span className="text-red-500">₹620</span>
        </div>

        <div className="pt-3 border-t text-xs text-muted-foreground">
          Most leaks happen when you’re tired or bored.
        </div>
      </CardContent>
    </Card>
  )
}
